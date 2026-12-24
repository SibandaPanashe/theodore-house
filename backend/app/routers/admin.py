from datetime import date

from fastapi import APIRouter, Depends, HTTPException, Response
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.core.db import get_db
from app.core.security import create_session_cookie, verify_password
from app.models import BlockedDate, Booking, Room, StaffUser

router = APIRouter(prefix="/admin", tags=["admin"])

class LoginIn(BaseModel):
    email: str
    password: str

@router.post("/login")
def login(payload: LoginIn, response: Response, db: Session = Depends(get_db)):
    user = db.query(StaffUser).filter(StaffUser.email == payload.email).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(401, "Invalid credentials")
    cookie = create_session_cookie(user.id)
    from app.core.config import settings as _s
    _is_https = _s.FRONTEND_URL.startswith("https://")
    response.set_cookie("th_session", cookie, httponly=True, samesite="none" if _is_https else "lax", secure=_is_https)
    from app.core.csrf import ensure_csrf_cookie
    ensure_csrf_cookie(response)
    from app.core.csrf import ensure_csrf_cookie
    ensure_csrf_cookie(response)
    return {"ok": True, "role": user.role}

@router.post("/logout")
def logout(response: Response):
    response.delete_cookie("th_session")
    return {"ok": True}

@router.get("/bookings")
def list_bookings(db: Session = Depends(get_db)):
    rows = db.query(Booking).order_by(Booking.created_at.desc()).all()
    return [{
        "reference": b.reference, "room_id": b.room_id, "guest_name": b.guest_name,
        "email": b.email, "phone": b.phone, "check_in": str(b.check_in),
        "check_out": str(b.check_out), "guests": b.guests,
        "total_cents": b.total_cents, "status": b.status,
        "expires_at": b.expires_at, "created_at": b.created_at,
    } for b in rows]

class StatusUpdate(BaseModel):
    status: str

@router.patch("/bookings/{reference}")
def update_booking(reference: str, payload: StatusUpdate, db: Session = Depends(get_db)):
    b = db.query(Booking).filter(Booking.reference == reference).first()
    if not b:
        raise HTTPException(404, "Booking not found")
    if payload.status not in ("pending", "confirmed", "cancelled", "expired"):
        raise HTTPException(422, "Invalid status")
    b.status = payload.status
    db.commit()
    return {"reference": b.reference, "status": b.status}

class BlockedDateIn(BaseModel):
    room_id: int
    start_date: date
    end_date: date
    reason: str | None = None

@router.post("/blocked-dates", status_code=201)
def create_blocked(payload: BlockedDateIn, db: Session = Depends(get_db)):
    bd = BlockedDate(**payload.model_dump())
    db.add(bd)
    db.commit()
    db.refresh(bd)
    return {"id": bd.id, "room_id": bd.room_id, "start_date": str(bd.start_date), "end_date": str(bd.end_date)}

@router.delete("/blocked-dates/{id}")
def delete_blocked(id: int, db: Session = Depends(get_db)):
    bd = db.query(BlockedDate).get(id)
    if not bd:
        raise HTTPException(404, "Not found")
    db.delete(bd)
    db.commit()
    return {"ok": True}

class RoomPatch(BaseModel):
    name: str | None = None
    description: str | None = None
    nightly_cents: int | None = None
    max_guests: int | None = None
    beds: int | None = None
    baths: str | None = None
    active: bool | None = None

@router.patch("/rooms/{room_id}")
def patch_room(room_id: int, payload: RoomPatch, db: Session = Depends(get_db)):
    room = db.query(Room).get(room_id)
    if not room:
        raise HTTPException(404, "Room not found")
    for k, v in payload.model_dump(exclude_none=True).items():
        setattr(room, k, v)
    db.commit()
    return {"id": room.id, "slug": room.slug, "name": room.name, "nightly_cents": room.nightly_cents}
