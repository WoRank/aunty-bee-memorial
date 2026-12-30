import json
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from app.core.deps import get_db, require_roles
from app.models.app_setting import AppSetting

router = APIRouter(prefix="/api/live", tags=["live"])

LIVE_KEY = "live_stream"


class LiveConfig(BaseModel):
    enabled: bool = False
    url: str = ""
    title: str = "Live Stream"


def _get_or_create(db: Session) -> AppSetting:
    row = db.query(AppSetting).filter(AppSetting.key == LIVE_KEY).first()
    if not row:
        row = AppSetting(key=LIVE_KEY, value='{"enabled":false,"url":"","title":"Live Stream"}')
        db.add(row)
        db.commit()
        db.refresh(row)
    return row


@router.get("")
def get_live_config(db: Session = Depends(get_db)):
    row = _get_or_create(db)
    try:
        data = json.loads(row.value or "{}")
    except Exception:
        data = {}
    return {
        "enabled": bool(data.get("enabled", False)),
        "url": data.get("url", ""),
        "title": data.get("title", "Live Stream"),
    }


@router.put("", dependencies=[Depends(require_roles("admin", "superadmin"))])
def set_live_config(payload: LiveConfig, db: Session = Depends(get_db)):
    row = _get_or_create(db)
    row.value = json.dumps(payload.model_dump())
    db.commit()
    return {"ok": True}
