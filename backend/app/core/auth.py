from fastapi import Depends, HTTPException, Request
from jose import JWTError, jwt
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.db import get_db
from app.models import StaffUser


def get_current_staff(request: Request, db: Session = Depends(get_db)) -> StaffUser:
    token = request.cookies.get("th_session")
    if not token:
        raise HTTPException(401, "Not authenticated")
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=["HS256"])
        user_id = int(payload.get("sub"))
    except (JWTError, ValueError):
        raise HTTPException(401, "Invalid session")
    user = db.get(StaffUser, user_id)
    if not user:
        raise HTTPException(401, "User not found")
    return user
