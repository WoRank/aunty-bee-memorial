from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from slowapi import Limiter
from slowapi.middleware import SlowAPIMiddleware
from slowapi.util import get_remote_address

from app.api import (
    admin, announcements, announcers, auth, biography,
    condolences, gallery, rsvp, services, tributes,
)
from app.api import admin_crud
from app.api import admin_stats
from app.core.config import settings
from app.db.session import engine
from app.db.base import Base
from app import models  # noqa: F401  (registers models)
from app.db.seed import run_seed

limiter = Limiter(key_func=get_remote_address)


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    run_seed()
    yield


app = FastAPI(title="Aunty Bee Memorial API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.state.limiter = limiter
app.add_middleware(SlowAPIMiddleware)

if settings.storage_backend == "local":
    from pathlib import Path
    Path(settings.upload_dir).mkdir(parents=True, exist_ok=True)
    app.mount("/uploads", StaticFiles(directory=settings.upload_dir), name="uploads")
    static_dir = Path(__file__).parent / "static"
    if static_dir.exists():
        app.mount("/static", StaticFiles(directory=static_dir), name="static")

for router in [
    auth.router, services.router, tributes.router, biography.router,
    announcers.router, gallery.router, rsvp.router, condolences.router,
    announcements.router, admin.router, admin_crud.router, admin_stats.router,
]:
    app.include_router(router)


@app.get("/health")
def health():
    return {"status": "ok"}