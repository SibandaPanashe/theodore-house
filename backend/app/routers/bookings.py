from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo
import secrets
from app.core.db import get_db
from app.models import Room, Booking
from app.schemas import BookingCreate
from app.services.notifications import notify_booking_created

router = APIRouter(prefix="/bookings", tags=["bookings"])
HARARE = ZoneInfo("Africa/Harare")

@router.post("", status_code=201)
def create_booking(payload: BookingCreate, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    room = db.query(Room).filter(Room.slug == payload.room, Room.active == True).first()
    if not room:
        raise HTTPException(404, "Room not found")
    if payload.check_out <= payload.check_in:
        raise HTTPException(422, "check_out must be after check_in")
    if payload.guests > room.max_guests:
        raise HTTPException(422, f"Max {room.max_guests} guests for this room")
    today = datetime.now(HARARE).date()
    if payload.check_in < today:
        raise HTTPException(422, "check_in cannot be in the past")
    nights = (payload.check_out - payload.check_in).days
    total_cents = nights * room.nightly_cents
    now = datetime.now(timezone.utc)
    expires_at = now + timedelta(minutes=30)
    reference = "TH-" + secrets.token_hex(4).upper()
    guest_token = secrets.token_urlsafe(32)
    booking = Booking(
        reference=reference, room_id=room.id, guest_name=payload.name,
        email=payload.email, phone=payload.phone,
        check_in=payload.check_in, check_out=payload.check_out,
        guests=payload.guests, total_cents=total_cents,
        status="pending", expires_at=expires_at, guest_token=guest_token,
    )
    db.add(booking)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, "Those dates are already taken")
    db.refresh(booking)
    background_tasks.add_task(notify_booking_created, booking)
    return {
        "reference": booking.reference, "total_cents": booking.total_cents,
        "expires_at": booking.expires_at, "guest_token": booking.guest_token,
        "status": booking.status,
    }

@router.get("/{reference}")
def get_booking(reference: str, token: str, db: Session = Depends(get_db)):
    b = db.query(Booking).filter(Booking.reference == reference, Booking.guest_token == token).first()
    if not b:
        raise HTTPException(404, "Booking not found")
    return {
        "reference": b.reference, "status": b.status,
        "check_in": str(b.check_in), "check_out": str(b.check_out),
        "guests": b.guests, "total_cents": b.total_cents, "expires_at": b.expires_at,
    }
