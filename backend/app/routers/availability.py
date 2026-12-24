from datetime import date

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.core.db import get_db
from app.models import Room

router = APIRouter(prefix="/rooms", tags=["availability"])

@router.get("/{slug}/availability")
def get_availability(slug: str, from_: date, to: date, db: Session = Depends(get_db)):
    room = db.query(Room).filter(Room.slug == slug, Room.active == True).first()
    if not room:
        raise HTTPException(404, "Room not found")
    if to <= from_:
        raise HTTPException(422, "to must be after from")

    blocked = db.execute(text("""
        SELECT start_date, end_date FROM blocked_dates
        WHERE room_id = :rid AND start_date < :to AND end_date >= :from
    """), {"rid": room.id, "from": from_, "to": to}).fetchall()

    bookings = db.execute(text("""
        SELECT check_in, check_out FROM bookings
        WHERE room_id = :rid AND status IN ('pending','confirmed')
          AND check_in < :to AND check_out > :from
    """), {"rid": room.id, "from": from_, "to": to}).fetchall()

    ranges = [
        {"start": str(s), "end": str(e), "type": "blocked"} for s, e in blocked
    ] + [
        {"start": str(s), "end": str(e), "type": "booking"} for s, e in bookings
    ]
    return {"room": slug, "from": str(from_), "to": str(to), "unavailable": ranges}
