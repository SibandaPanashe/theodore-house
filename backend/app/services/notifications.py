import asyncio
import logging
import smtplib
from email.message import EmailMessage

from app.core.config import settings

log = logging.getLogger("notifications")

def _send_sync(to: str, subject: str, body: str):
    msg = EmailMessage()
    msg["From"] = settings.SMTP_FROM
    msg["To"] = to
    msg["Subject"] = subject
    msg.set_content(body)
    try:
        with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=10) as s:
            if settings.SMTP_USER:
                s.login(settings.SMTP_USER, settings.SMTP_PASS)
            s.send_message(msg)
    except Exception as e:
        log.warning("Email send failed (%s): %s", to, e)

async def send_email(to: str, subject: str, body: str):
    """Send email without blocking; never raises."""
    try:
        await asyncio.to_thread(_send_sync, to, subject, body)
    except Exception as e:
        log.warning("Async email wrapper failed: %s", e)

async def notify_booking_created(b):
    subject = f"Booking hold created — {b.reference}"
    body = (
        f"Hello {b.guest_name},\n\n"
        f"Your dates ({b.check_in} → {b.check_out}) are held for 30 minutes.\n"
        f"Reference: {b.reference}\n"
        f"Total: ${b.total_cents / 100:.2f}\n\n"
        "Complete payment to confirm. If payment is not received in 30 minutes, the hold expires.\n\n"
        "Theodore House"
    )
    await send_email(b.email, subject, body)
    await send_email(settings.OWNER_EMAIL, subject, body)

async def notify_booking_status(b, new_status: str):
    subject = f"Booking {new_status} — {b.reference}"
    body = f"Booking {b.reference} for {b.guest_name} ({b.check_in} → {b.check_out}) is now {new_status}."
    await send_email(b.email, subject, body)
    await send_email(settings.OWNER_EMAIL, subject, body)
