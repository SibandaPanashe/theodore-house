import asyncio
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.db import engine, Base
from app.core.constraints import ensure_overlap_constraint
from app.core.rate_limit import rate_limit_middleware
from app.core.csrf import csrf_protect
from app.routers import rooms, enquiries, availability, bookings, payments, admin, documents
from app.jobs import expire_pending_bookings

Base.metadata.create_all(bind=engine)
ensure_overlap_constraint()

async def expiry_loop():
    while True:
        try:
            expire_pending_bookings()
        except Exception:
            pass
        await asyncio.sleep(60)

@asynccontextmanager
async def lifespan(app: FastAPI):
    task = asyncio.create_task(expiry_loop())
    yield
    task.cancel()

app = FastAPI(title="Theodore House API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def rate_limit(request: Request, call_next):
    return await rate_limit_middleware(request, call_next)

@app.middleware("http")
async def csrf(request: Request, call_next):
    return await csrf_protect(request, call_next)

for r in (rooms, enquiries, availability, bookings, payments, admin, documents):
    app.include_router(r.router, prefix="/api/v1")

@app.get("/health")
def health():
    return {"status": "ok"}
