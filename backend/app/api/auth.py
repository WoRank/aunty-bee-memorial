from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.deps import get_db, require_roles
from app.core.security import create_access_token, hash_code
from app.models.access_code import AccessCode
from app.models.user import User
from app.schemas.auth import AccessCodeCreate, CodeLogin, TokenOut

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/code", response_model=TokenOut)
def login_with_code(payload: CodeLogin, db: Session = Depends(get_db)):
    code = (
        db.query(AccessCode)
        .filter(AccessCode.code_hash == hash_code(payload.code), AccessCode.revoked == False)  # noqa: E712
        .first()
    )
    if not code:
        raise HTTPException(401, "Invalid access code")
    if code.expires_at and code.expires_at < datetime.now(timezone.utc):
        raise HTTPException(401, "Code expired")
    if code.max_uses is not None and code.uses >= code.max_uses:
        raise HTTPException(401, "Code exhausted")

    code.uses += 1
    user = User(name=payload.name or "Guest", role=code.role, access_code_id=code.id)
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(str(user.id), user.role)
    return TokenOut(access_token=token, role=user.role, name=user.name)


@router.post("/codes", dependencies=[Depends(require_roles("admin", "superadmin"))])
def create_code(payload: AccessCodeCreate, db: Session = Depends(get_db)):
    h = hash_code(payload.code)
    if db.query(AccessCode).filter(AccessCode.code_hash == h).first():
        raise HTTPException(400, "Code already exists")
    code = AccessCode(
        code_hash=h, label=payload.label, role=payload.role, max_uses=payload.max_uses
    )
    db.add(code)
    db.commit()
    db.refresh(code)
    return {"id": code.id, "label": code.label, "role": code.role}