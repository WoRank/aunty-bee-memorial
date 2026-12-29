from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.deps import get_db
from app.models.announcer import Announcer
from app.schemas.content import AnnouncerOut

router = APIRouter(prefix="/api/announcers", tags=["announcers"])


@router.get("", response_model=list[AnnouncerOut])
def list_announcers(role: str | None = None, db: Session = Depends(get_db)):
    q = db.query(Announcer)
    if role:
        q = q.filter(Announcer.role == role)
    return q.order_by(Announcer.order).all()