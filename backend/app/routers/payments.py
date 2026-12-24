from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from datetime import datetime, timezone
from app.core.db import get_db
from app.models import Booking, Payment
from app.services.notifications import notify_booking_status
from app.services.paynow_gateway import start_paynow_payment

router = APIRouter(prefix="/payments", tags=["payments"])

@router.post("/bookings/{reference}/payments")
def start_payment(reference: str, token: str, db: Session = Depends(get_db)):
    b = db.query(Booking).filter(Booking.reference == reference, Booking.guest_token == token).first()
    if not b:
        raise HTTPException(404, "Booking not found")
    if b.status != "pending":
        raise HTTPException(409, "Booking is not pending")
    if b.expires_at and b.expires_at < datetime.now(timezone.utc):
        raise HTTPException(409, "Booking hold expired")

    poll_url, msg = start_paynow_payment(b)
    p = Payment(
        booking_id=b.id,
        amount_cents=b.total_cents,
        method="paynow",
        status="pending",
        poll_url=poll_url,
    )
    db.add(p)
    db.commit()
    db.refresh(p)
    return {
        "payment_id": p.id,
        "amount_cents": p.amount_cents,
        "poll_url": p.poll_url,
        "status": p.status,
        "message": msg,
    }

@router.post("/paynow/result")
def paynow_result(payload: dict, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    ref = payload.get("reference")
    b = db.query(Booking).filter(Booking.reference == ref).first()
    if b and payload.get("status", "").lower() == "paid" and b.status != "confirmed":
        b.status = "confirmed"
        db.commit()
        background_tasks.add_task(notify_booking_status, b, "confirmed")
    return {"ok": True}

@router.get("/stub/{reference}")
def stub_poll(reference: str, db: Session = Depends(get_db)):
    """Simulates Paynow callback for local testing."""
    b = db.query(Booking).filter(Booking.reference == reference).first()
    if not b:
        raise HTTPException(404, "Not found")
    if b.status == "pending":
        b.status = "confirmed"
        db.commit()
    return {"reference": reference, "status": b.status}
