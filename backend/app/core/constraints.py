from sqlalchemy import text

from app.core.db import engine


def ensure_overlap_constraint():
    with engine.begin() as conn:
        conn.execute(text("CREATE EXTENSION IF NOT EXISTS btree_gist;"))
        conn.execute(text("""
            DO $$
            BEGIN
                IF NOT EXISTS (
                    SELECT 1 FROM pg_constraint WHERE conname = 'no_overlap'
                ) THEN
                    ALTER TABLE bookings
                    ADD CONSTRAINT no_overlap
                    EXCLUDE USING gist (
                        room_id WITH =,
                        daterange(check_in, check_out, '[]') WITH &&
                    ) WHERE (status IN ('pending', 'confirmed'));
                END IF;
            END $$;
        """))
