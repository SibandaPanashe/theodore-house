import hashlib
from pathlib import Path
from jinja2 import Environment, FileSystemLoader, select_autoescape
from weasyprint import HTML
from sqlalchemy.orm import Session
from app.models import Booking, Room, ManualPayment, Document
from app.core.config import settings

TEMPLATE_DIR = Path(__file__).parent / "doc_templates"
STORAGE_DIR = Path("storage/documents")
STORAGE_DIR.mkdir(parents=True, exist_ok=True)

env = Environment(
    loader=FileSystemLoader(str(TEMPLATE_DIR)),
    autoescape=select_autoescape(["html"]),
)

def _context_booking(db: Session, b: Booking) -> dict:
    room = db.get(Room, b.room_id)
    paid_cents = sum(
        p.amount_cents for p in db.query(ManualPayment).filter(ManualPayment.booking_id == b.id).all()
    )
    balance_cents = b.total_cents - paid_cents
    nights = (b.check_out - b.check_in).days
    return {
        "guest_name": b.guest_name,
        "guest_email": b.email,
        "guest_phone": b.phone,
        "booking_reference": b.reference,
        "room_name": room.name if room else "Room",
        "arrival_date": b.check_in.isoformat(),
        "departure_date": b.check_out.isoformat(),
        "check_in_time": "14:00",
        "check_out_time": "10:00",
        "nights": nights,
        "guest_count": b.guests,
        "total_amount": f"{b.total_cents / 100:.2f}",
        "amount_paid": f"{paid_cents / 100:.2f}",
        "balance_due": f"{balance_cents / 100:.2f}",
        "payment_status": "Paid in full" if balance_cents <= 0 else ("Partially paid" if paid_cents > 0 else "Unpaid"),
        "status": b.status,
        "issued_at": b.created_at.isoformat() if b.created_at else "",
        "location": "Marlborough, Harare, Zimbabwe",
        "contact_phone": "+263 773 103 055",
        "contact_whatsapp": "https://wa.me/263773103055",
    }

def render_booking_pdf(db: Session, b: Booking, doc_type: str, staff_id: int | None = None) -> tuple[Path, str]:
    template_name = {
        "confirmation": "booking_confirmation.html",
        "hold": "booking_hold.html",
        "cancellation": "booking_cancellation.html",
    }.get(doc_type, "booking_confirmation.html")

    context = _context_booking(db, b)
    template = env.get_template(template_name)
    html_content = template.render(**context)

    out_path = STORAGE_DIR / f"{doc_type}_{b.reference}.pdf"
    HTML(string=html_content).write_pdf(str(out_path))

    checksum = hashlib.sha256(out_path.read_bytes()).hexdigest()

    doc = Document(
        type=doc_type,
        entity_id=b.id,
        reference=b.reference,
        path=str(out_path),
        checksum=checksum,
        created_by=staff_id,
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)

    return out_path, checksum

def render_receipt_pdf(db: Session, b: Booking, payment: ManualPayment, staff_id: int | None = None) -> tuple[Path, str]:
    context = _context_booking(db, b)
    context.update({
        "receipt_number": f"RCPT-{b.reference}-{payment.id}",
        "payment_method": payment.method,
        "payment_reference": payment.reference or "N/A",
        "payment_note": payment.note or "",
        "paid_amount": f"{payment.amount_cents / 100:.2f}",
        "paid_at": payment.created_at.isoformat() if payment.created_at else "",
    })
    template = env.get_template("receipt.html")
    html_content = template.render(**context)

    out_path = STORAGE_DIR / f"receipt_{b.reference}_{payment.id}.pdf"
    HTML(string=html_content).write_pdf(str(out_path))

    checksum = hashlib.sha256(out_path.read_bytes()).hexdigest()

    doc = Document(
        type="receipt",
        entity_id=b.id,
        reference=context["receipt_number"],
        path=str(out_path),
        checksum=checksum,
        created_by=staff_id,
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)

    return out_path, checksum
