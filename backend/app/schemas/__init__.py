from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, EmailStr


class RoomOut(BaseModel):
    id: int
    slug: str
    name: str
    description: str
    nightly_cents: int
    max_guests: int
    beds: int
    baths: str

    class Config:
        from_attributes = True

class EnquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str | None = None
    message: str
    room_id: int | None = None

class EnquiryOut(EnquiryCreate):
    id: int
    created_at: datetime
    handled: bool
    class Config:
        from_attributes = True

class BookingCreate(BaseModel):
    room: str
    check_in: date
    check_out: date
    guests: int
    name: str
    email: EmailStr
    phone: str

class BookingOut(BaseModel):
    reference: str
    total_cents: int
    expires_at: datetime
    guest_token: str
    status: str
    class Config:
        from_attributes = True
