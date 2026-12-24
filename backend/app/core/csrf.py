import secrets

from fastapi import HTTPException, Request, Response

CSRF_COOKIE = "th_csrf"
CSRF_HEADER = "x-csrf-token"

def ensure_csrf_cookie(response: Response) -> str:
    token = secrets.token_urlsafe(24)
    from app.core.config import settings as _s2
    _is_https2 = _s2.FRONTEND_URL.startswith("https://")
    response.set_cookie(CSRF_COOKIE, token, httponly=False, samesite="none" if _is_https2 else "lax", secure=_is_https2)
    return token

async def csrf_protect(request: Request, call_next):
    if request.method in ("POST", "PATCH", "DELETE") and "/admin/" in request.url.path and not request.url.path.endswith("/login"):
        cookie_token = request.cookies.get(CSRF_COOKIE)
        header_token = request.headers.get(CSRF_HEADER)
        if not cookie_token or not header_token or cookie_token != header_token:
            raise HTTPException(403, "CSRF token missing or invalid")
    return await call_next(request)
