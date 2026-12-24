import logging

from app.core.config import settings

log = logging.getLogger("paynow")

def start_paynow_payment(booking, method: str = "ecocash"):
    """
    Returns (poll_url, instructions) or (None, error).
    Uses the Paynow SDK if credentials exist, otherwise returns a stub poll_url.
    """
    if not settings.PAYNOW_INTEGRATION_ID or not settings.PAYNOW_INTEGRATION_KEY:
        log.warning("Paynow credentials missing — returning stub poll_url.")
        return (
            f"http://localhost:8000/api/v1/payments/stub/{booking.reference}",
            "Paynow is running in stub mode. Configure PAYNOW_INTEGRATION_ID and KEY in .env to go live.",
        )

    try:
        from paynow import Paynow
        paynow = Paynow(
            settings.PAYNOW_INTEGRATION_ID,
            settings.PAYNOW_INTEGRATION_KEY,
            settings.PAYNOW_RETURN_URL,
            settings.PAYNOW_RESULT_URL,
        )
        payment = paynow.create_payment(booking.reference, booking.email)
        payment.add(f"Booking {booking.reference}", booking.total_cents / 100.0)
        response = paynow.send(payment)
        if response and response.success:
            return response.poll_url, "Payment initiated via Paynow"
        return None, getattr(response, "errors", "Paynow rejected the request")
    except Exception as e:
        log.exception("Paynow SDK error")
        return None, str(e)
