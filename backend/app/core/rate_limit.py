from fastapi import Request, HTTPException
from collections import defaultdict, deque
import time

_hits = defaultdict(lambda: deque())
LIMIT = 20
WINDOW = 60  # seconds

async def rate_limit_middleware(request: Request, call_next):
    path = request.url.path
    if path.startswith("/api/v1/bookings") or path.startswith("/api/v1/enquiries") or path.startswith("/api/v1/admin/login"):
        ip = request.client.host if request.client else "unknown"
        key = f"{ip}:{path}"
        now = time.time()
        q = _hits[key]
        while q and now - q[0] > WINDOW:
            q.popleft()
        if len(q) >= LIMIT:
            raise HTTPException(429, "Too many requests — please slow down")
        q.append(now)
    return await call_next(request)
