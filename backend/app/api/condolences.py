from hashlib import sha256

from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session

from app.core.deps import get_db, require_roles
from app.models.condolence import Condolence
from app.schemas.condolence import CondolenceIn, CondolenceOut

router = APIRouter(prefix="/api/condolences", tags=["condolences"])


@router.get("", response_model=list[CondolenceOut])
def list_condolences(db: Session = Depends(get_db)):
    return (
        db.query(Condolence)
        .filter(Condolence.approved == True)  # noqa: E712
        .order_by(Condolence.created_at.desc())
        .all()
    )


@router.post("", response_model=CondolenceOut, status_code=201)
def create_condolence(payload: CondolenceIn, request: Request, db: Session = Depends(get_db)):
    if payload.honeypot:
        raise HTTPException(400, "Spam detected")
    ip = request.client.host if request.client else "unknown"
    c = Condolence(
        name=payload.name,
        message=payload.message,
        approved=False,
        ip_hash=sha256(ip.encode()).hexdigest(),
    )
    db.add(c)
    db.commit()
    db.refresh(c)
    return c


@router.post("/{cid}/approve", dependencies=[Depends(require_roles("admin", "superadmin"))])
def approve_condolence(cid: int, db: Session = Depends(get_db)):
    c = db.get(Condolence, cid)
    if not c:
        raise HTTPException(404, "Not found")
    c.approved = True
    db.commit()
    return {"ok": True}