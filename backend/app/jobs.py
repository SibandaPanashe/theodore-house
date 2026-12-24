from datetime import datetime, timezone
from sqlalchemy import update
from app.core.db import SessionLocal
from app.models import Booking

def expire_pending_bookings() -> int:
    """Mark pending bookings whose hold expired."""
    now = datetime.now(timezone.utc)
    db = SessionLocal()
    try:
        res = db.execute(
            update(Booking)
            .where(Booking.status == "pending", Booking.expires_at < now)
            .values(status="expired")
        )
        db.commit()
        return res.rowcount or 0
    finally:
        db.close()
