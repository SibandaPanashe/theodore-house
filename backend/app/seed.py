from app.core.constraints import ensure_overlap_constraint
from app.core.db import Base, SessionLocal, engine
from app.core.security import hash_password
from app.models import Room, StaffUser


def seed():
    Base.metadata.create_all(bind=engine)
    ensure_overlap_constraint()
    db = SessionLocal()
    if db.query(Room).first() is None:
        db.add_all([
            Room(slug="main-house", name="Main House (3 Bedroom)", description="Expansive primary residence...", nightly_cents=15000, max_guests=6, beds=3, baths="2.5"),
            Room(slug="cottage-2bed", name="2-Bedroom Cottage", description="Private courtyard...", nightly_cents=12000, max_guests=4, beds=2, baths="2"),
            Room(slug="cottage-1bed", name="One Bedroomed Cottage", description="Intimate garden...", nightly_cents=10000, max_guests=2, beds=1, baths="1"),
        ])
        print("Seeded 3 rooms.")
    if db.query(StaffUser).first() is None:
        db.add(StaffUser(email="admin@theodorehouse.co.zw", password_hash=hash_password("changeme123"), role="admin"))
        print("Seeded staff user: admin@theodorehouse.co.zw / changeme123")
    db.commit()
    db.close()

if __name__ == "__main__":
    seed()
