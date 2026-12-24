from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, EmailStr


class RoomOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    slug: str
    name: str
    description: str
    nightly_cents: int
    max_guests: int
    beds: int
    baths: str


class EnquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str | None = None
    message: str
    room_id: int | None = None


class EnquiryOut(EnquiryCreate):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime
    handled: bool


class BookingCreate(BaseModel):
    room: str
    check_in: date
    check_out: date
    guests: int
    name: str
    email: EmailStr
    phone: str


class BookingOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    reference: str
    total_cents: int
    expires_at: datetime
    guest_token: str
    status: str
