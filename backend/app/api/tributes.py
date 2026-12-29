from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.deps import get_db
from app.models.tribute import Tribute
from app.schemas.content import TributeOut

router = APIRouter(prefix="/api/tributes", tags=["tributes"])


@router.get("", response_model=list[TributeOut])
def list_tributes(group: str | None = None, db: Session = Depends(get_db)):
    q = db.query(Tribute).filter(Tribute.published == True)  # noqa: E712
    if group:
        q = q.filter(Tribute.author_group == group)
    return q.order_by(Tribute.order).all()