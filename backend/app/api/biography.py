from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.deps import get_db
from app.models.biography import BiographyEntry
from app.schemas.content import BiographyOut

router = APIRouter(prefix="/api/biography", tags=["biography"])


@router.get("", response_model=list[BiographyOut])
def list_biography(db: Session = Depends(get_db)):
    return db.query(BiographyEntry).order_by(BiographyEntry.order).all()