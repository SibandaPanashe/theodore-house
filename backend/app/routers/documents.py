from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from pathlib import Path
from app.core.db import get_db
from app.core.auth import get_current_staff
from app.models import Booking, StaffUser, ManualPayment
from app.services.documents import render_booking_pdf, render_receipt_pdf

router = APIRouter(tags=["documents"])

# Guest-facing (token-protected)
@router.get("/bookings/{reference}/documents/{doc_type}")
def download_guest_document(
    reference: str,
    doc_type: str,  # confirmation, hold, cancellation
    token: str,
    db: Session = Depends(get_db),
):
    b = db.query(Booking).filter(Booking.reference == reference, Booking.guest_token == token).first()
    if not b:
        raise HTTPException(404, "Booking not found")
    if doc_type not in ("confirmation", "hold", "cancellation"):
        raise HTTPException(422, "Unsupported document type")
    path, _ = render_booking_pdf(db, b, doc_type)
    return FileResponse(path, media_type="application/pdf", filename=path.name)

# Staff-facing
@router.get("/admin/bookings/{reference}/documents/{doc_type}")
def download_staff_document(
    reference: str,
    doc_type: str,
    db: Session = Depends(get_db),
    staff: StaffUser = Depends(get_current_staff),
):
    b = db.query(Booking).filter(Booking.reference == reference).first()
    if not b:
        raise HTTPException(404, "Booking not found")
    path, _ = render_booking_pdf(db, b, doc_type, staff_id=staff.id)
    return FileResponse(path, media_type="application/pdf", filename=path.name)

@router.post("/admin/bookings/{reference}/manual-payments")
def record_manual_payment(
    reference: str,
    payload: dict,
    db: Session = Depends(get_db),
    staff: StaffUser = Depends(get_current_staff),
):
    b = db.query(Booking).filter(Booking.reference == reference).first()
    if not b:
        raise HTTPException(404, "Booking not found")
    p = ManualPayment(
        booking_id=b.id,
        amount_cents=int(payload["amount_cents"]),
        method=payload.get("method", "cash"),
        reference=payload.get("reference"),
        note=payload.get("note"),
        staff_id=staff.id,
    )
    db.add(p)
    db.commit()
    db.refresh(p)

    # Generate receipt PDF
    path, checksum = render_receipt_pdf(db, b, p, staff_id=staff.id)
    return {
        "payment_id": p.id,
        "receipt_path": str(path),
        "receipt_checksum": checksum,
    }
