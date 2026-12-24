from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    DATABASE_URL: str
    SECRET_KEY: str
    FRONTEND_URL: str = "http://localhost:5173"

    PAYNOW_INTEGRATION_ID: str = ""
    PAYNOW_INTEGRATION_KEY: str = ""
    PAYNOW_RESULT_URL: str = ""
    PAYNOW_RETURN_URL: str = ""

    TIMEZONE: str = "Africa/Harare"

    SMTP_HOST: str = "localhost"
    SMTP_PORT: int = 1025
    SMTP_USER: str = ""
    SMTP_PASS: str = ""
    SMTP_FROM: str = "bookings@theodorehouse.co.zw"
    OWNER_EMAIL: str = "owner@theodorehouse.co.zw"

    # Policies
    CHECK_IN_TIME: str = "14:00"
    CHECK_OUT_TIME: str = "10:00"
    CANCELLATION_POLICY: str = (
        "Free cancellation up to 48 hours before arrival. "
        "50% charge applies within 48 hours of arrival. "
        "No-shows are charged in full."
    )
    HOUSE_RULES: str = (
        "No smoking indoors.|Quiet hours 22:00-07:00.|"
        "No pets.|No unregistered visitors.|"
        "Check-in from 14:00, check-out by 10:00."
    )
    ECOCASH_NUMBER: str = "0773 103 055"
    PAYMENT_INSTRUCTIONS: str = (
        "EcoCash: 0773 103 055 (Theodore House). "
        "Bank: details on request. "
        "WhatsApp proof of payment to +263 773 103 055 with your booking reference."
    )

    # Socials
    WHATSAPP_NUMBER: str = "263773103055"
    WHATSAPP_URL: str = "https://wa.me/263773103055"
    INSTAGRAM_URL: str = "https://instagram.com/theodorehouse"
    TIKTOK_URL: str = "https://tiktok.com/@theodorehouse"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
