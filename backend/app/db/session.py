from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.core.config import settings


def _normalize_database_url(url: str) -> str:
    """Force the psycopg (v3) driver.

    Render and some other providers hand out bare ``postgres://`` or
    ``postgresql://`` URLs. SQLAlchemy may route those to psycopg2,
    which is not installed. Rewrite them to the explicit psycopg v3
    driver so create_engine() always picks the installed driver.
    """
    for prefix in ("postgres://", "postgresql://"):
        if url.startswith(prefix):
            return "postgresql+psycopg://" + url[len(prefix):]
    return url


engine = create_engine(
    _normalize_database_url(settings.database_url),
    pool_pre_ping=True,
)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
