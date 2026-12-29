from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session
from app.core.deps import get_db, require_roles
from app.models.rsvp import Rsvp
from app.models.condolence import Condolence
from app.models.photo import Photo
from app.models.access_code import AccessCode
from app.models.user import User
from app.models.audit_log import AuditLog

router = APIRouter(prefix="/api/admin", tags=["admin-stats"],
                   dependencies=[Depends(require_roles("admin", "superadmin"))])


@router.get("/stats")
def stats(db: Session = Depends(get_db)):
    rsvp_count = db.query(func.count(Rsvp.id)).scalar() or 0
    attending = db.query(func.coalesce(func.sum(Rsvp.attending_count), 0)).scalar() or 0
    transport = db.query(func.count(Rsvp.id)).filter(Rsvp.transport_needed == True).scalar() or 0  # noqa: E712
    pending_cond = db.query(func.count(Condolence.id)).filter(Condolence.approved == False).scalar() or 0  # noqa: E712
    pending_photos = db.query(func.count(Photo.id)).filter(Photo.approved == False).scalar() or 0  # noqa: E712
    codes = db.query(AccessCode).all()
    active_codes = sum(1 for c in codes if not c.revoked)
    near_limit = sum(1 for c in codes if not c.revoked and c.max_uses and c.uses >= c.max_uses * 0.9)
    users = db.query(func.count(User.id)).scalar() or 0
    return {
        "rsvps": rsvp_count,
        "attending": int(attending),
        "transport": transport,
        "pending_condolences": pending_cond,
        "pending_photos": pending_photos,
        "active_codes": active_codes,
        "codes_near_limit": near_limit,
        "users": users,
    }


@router.get("/rsvps")
def list_rsvps(event: str | None = None, transport: bool | None = None,
               db: Session = Depends(get_db)):
    q = db.query(Rsvp).order_by(Rsvp.created_at.desc())
    if event:
        q = q.filter(Rsvp.events.like(f"%{event}%"))
    if transport is not None:
        q = q.filter(Rsvp.transport_needed == transport)
    return [
        {
            "id": r.id,
            "household_id": r.household_id,
            "guest_name": r.guest_name,
            "phone": r.phone,
            "attending_count": r.attending_count,
            "events": [e for e in (r.events or "").split(",") if e],
            "transport_needed": r.transport_needed,
            "notes": r.notes,
            "created_at": r.created_at,
        }
        for r in q.all()
    ]


@router.get("/users")
def list_users(db: Session = Depends(get_db)):
    return [
        {
            "id": u.id,
            "name": u.name,
            "role": u.role,
            "phone": u.phone,
            "created_at": u.created_at,
            "access_code_id": u.access_code_id,
        }
        for u in db.query(User).order_by(User.created_at.desc()).all()
    ]


@router.get("/audit")
def audit_log(limit: int = 50, db: Session = Depends(get_db)):
    rows = db.query(AuditLog).order_by(AuditLog.at.desc()).limit(limit).all()
    return [
        {
            "id": a.id,
            "actor_id": a.actor_id,
            "action": a.action,
            "entity": a.entity,
            "entity_id": a.entity_id,
            "detail": a.detail,
            "at": a.at,
        }
        for a in rows
    ]


from pydantic import BaseModel


class AuditIn(BaseModel):
    action: str
    entity: str
    entity_id: str | None = None
    detail: str | None = None


@router.post("/audit", status_code=201)
def create_audit(p: AuditIn, db: Session = Depends(get_db),
                 user=Depends(require_roles("admin", "superadmin"))):
    from app.models.audit_log import AuditLog
    db.add(AuditLog(actor_id=int(user["id"]), action=p.action, entity=p.entity,
                    entity_id=p.entity_id, detail=p.detail))
    db.commit()
    return {"ok": True}
