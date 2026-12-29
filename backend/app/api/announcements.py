from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.deps import get_db, require_roles
from app.models.announcement import Announcement
from app.schemas.announcement import AnnouncementIn, AnnouncementOut

router = APIRouter(prefix="/api/announcements", tags=["announcements"])


@router.get("", response_model=list[AnnouncementOut])
def list_announcements(db: Session = Depends(get_db)):
    return (
        db.query(Announcement)
        .filter(Announcement.published == True)  # noqa: E712
        .order_by(Announcement.created_at.desc())
        .all()
    )


@router.post("", response_model=AnnouncementOut, status_code=201,
             dependencies=[Depends(require_roles("admin", "superadmin"))])
def create_announcement(payload: AnnouncementIn, db: Session = Depends(get_db)):
    a = Announcement(**payload.model_dump())
    db.add(a)
    db.commit()
    db.refresh(a)
    return a
