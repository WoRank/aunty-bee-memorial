import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from app.core.deps import get_db, require_roles
from app.models.push_subscription import PushSubscription
from app.core.config import settings

router = APIRouter(prefix="/api/push", tags=["push"])


class SubscriptionIn(BaseModel):
    endpoint: str
    keys: dict


@router.get("/vapid-public-key")
def vapid_public_key():
    if not settings.vapid_public_key:
        raise HTTPException(503, "Push not configured")
    return {"publicKey": settings.vapid_public_key}


@router.post("/subscribe", status_code=201)
def subscribe(payload: SubscriptionIn, db: Session = Depends(get_db)):
    existing = db.query(PushSubscription).filter(
        PushSubscription.endpoint == payload.endpoint
    ).first()
    if existing:
        existing.p256dh = payload.keys.get("p256dh", "")
        existing.auth = payload.keys.get("auth", "")
        db.commit()
        return {"ok": True, "updated": True}
    sub = PushSubscription(
        endpoint=payload.endpoint,
        p256dh=payload.keys.get("p256dh", ""),
        auth=payload.keys.get("auth", ""),
    )
    db.add(sub)
    db.commit()
    return {"ok": True, "created": True}


@router.post("/send", dependencies=[Depends(require_roles("admin", "superadmin"))])
def send_push(payload: dict, db: Session = Depends(get_db)):
    from pywebpush import webpush, WebPushException
    subs = db.query(PushSubscription).all()
    if not subs:
        return {"sent": 0, "failed": 0, "total": 0, "message": "No subscribers"}

    if not settings.vapid_private_key:
        raise HTTPException(503, "Push not configured")

    vapid_claims = {"sub": "mailto:admin@auntybee.memorial"}

    sent = 0
    failed = 0
    for sub in subs:
        try:
            webpush(
                subscription_info={
                    "endpoint": sub.endpoint,
                    "keys": {"p256dh": sub.p256dh, "auth": sub.auth},
                },
                data=json.dumps(payload),
                vapid_private_key=settings.vapid_private_key,
                vapid_claims=vapid_claims,
            )
            sent += 1
        except WebPushException as e:
            if e.response and e.response.status_code in (404, 410):
                db.delete(sub)
                db.commit()
            failed += 1

    return {"sent": sent, "failed": failed, "total": len(subs)}
