from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
from pathlib import Path
from app.core.deps import get_db, require_roles
from app.core.config import settings
from app.models.service_event import ServiceEvent
from app.models.tribute import Tribute
from app.models.biography import BiographyEntry
from app.models.announcer import Announcer
from app.models.photo import Photo
from app.models.announcement import Announcement
from app.models.access_code import AccessCode
from app.models.condolence import Condolence

router = APIRouter(prefix="/api/admin", tags=["admin-crud"], dependencies=[Depends(require_roles("admin", "superadmin"))])

class ServiceIn(BaseModel):
    title: str
    type: str
    start_at: str
    venue_name: str
    address: Optional[str] = None
    dress_code: Optional[str] = None
    notes: Optional[str] = None
    is_no_wake_keeping: bool = False
    order: int = 0

@router.get("/services")
def admin_list_services(db: Session = Depends(get_db)):
    return db.query(ServiceEvent).order_by(ServiceEvent.order).all()

@router.post("/services", status_code=201)
def admin_create_service(p: ServiceIn, db: Session = Depends(get_db)):
    from datetime import datetime
    obj = ServiceEvent(title=p.title, type=p.type, start_at=datetime.fromisoformat(p.start_at), venue_name=p.venue_name, address=p.address, dress_code=p.dress_code, notes=p.notes, is_no_wake_keeping=p.is_no_wake_keeping, order=p.order)
    db.add(obj); db.commit(); db.refresh(obj); return obj

@router.patch("/services/{sid}")
def admin_update_service(sid: int, p: dict, db: Session = Depends(get_db)):
    obj = db.get(ServiceEvent, sid)
    if not obj: raise HTTPException(404, "Not found")
    for k, v in p.items():
        if hasattr(obj, k) and k != "id": setattr(obj, k, v)
    db.commit(); return {"ok": True}

@router.delete("/services/{sid}")
def admin_delete_service(sid: int, db: Session = Depends(get_db)):
    obj = db.get(ServiceEvent, sid)
    if not obj: raise HTTPException(404, "Not found")
    db.delete(obj); db.commit(); return {"ok": True}

class TributeIn(BaseModel):
    author_group: str
    title: str
    scripture_ref: Optional[str] = None
    scripture_text: Optional[str] = None
    body: str
    image_url: Optional[str] = None
    published: bool = True
    order: int = 0

@router.get("/tributes")
def admin_list_tributes(db: Session = Depends(get_db)):
    return db.query(Tribute).order_by(Tribute.order).all()

@router.post("/tributes", status_code=201)
def admin_create_tribute(p: TributeIn, db: Session = Depends(get_db)):
    obj = Tribute(**p.dict()); db.add(obj); db.commit(); db.refresh(obj); return obj

@router.patch("/tributes/{tid}")
def admin_update_tribute(tid: int, p: dict, db: Session = Depends(get_db)):
    obj = db.get(Tribute, tid)
    if not obj: raise HTTPException(404, "Not found")
    for k, v in p.items():
        if hasattr(obj, k) and k != "id": setattr(obj, k, v)
    db.commit(); return {"ok": True}

@router.delete("/tributes/{tid}")
def admin_delete_tribute(tid: int, db: Session = Depends(get_db)):
    obj = db.get(Tribute, tid)
    if not obj: raise HTTPException(404, "Not found")
    db.delete(obj); db.commit(); return {"ok": True}

class BioIn(BaseModel):
    year: str
    title: str
    body: str
    order: int = 0

@router.get("/biography")
def admin_list_bio(db: Session = Depends(get_db)):
    return db.query(BiographyEntry).order_by(BiographyEntry.order).all()

@router.post("/biography", status_code=201)
def admin_create_bio(p: BioIn, db: Session = Depends(get_db)):
    obj = BiographyEntry(**p.dict()); db.add(obj); db.commit(); db.refresh(obj); return obj

@router.patch("/biography/{bid}")
def admin_update_bio(bid: int, p: dict, db: Session = Depends(get_db)):
    obj = db.get(BiographyEntry, bid)
    if not obj: raise HTTPException(404, "Not found")
    for k, v in p.items():
        if hasattr(obj, k) and k != "id": setattr(obj, k, v)
    db.commit(); return {"ok": True}

@router.delete("/biography/{bid}")
def admin_delete_bio(bid: int, db: Session = Depends(get_db)):
    obj = db.get(BiographyEntry, bid)
    if not obj: raise HTTPException(404, "Not found")
    db.delete(obj); db.commit(); return {"ok": True}

class AnnouncerIn(BaseModel):
    title: str
    name: str
    role: str = "announcer"
    order: int = 0

@router.get("/announcers")
def admin_list_announcers(db: Session = Depends(get_db)):
    return db.query(Announcer).order_by(Announcer.order).all()

@router.post("/announcers", status_code=201)
def admin_create_announcer(p: AnnouncerIn, db: Session = Depends(get_db)):
    obj = Announcer(**p.dict()); db.add(obj); db.commit(); db.refresh(obj); return obj

@router.patch("/announcers/{aid}")
def admin_update_announcer(aid: int, p: dict, db: Session = Depends(get_db)):
    obj = db.get(Announcer, aid)
    if not obj: raise HTTPException(404, "Not found")
    for k, v in p.items():
        if hasattr(obj, k) and k != "id": setattr(obj, k, v)
    db.commit(); return {"ok": True}

@router.delete("/announcers/{aid}")
def admin_delete_announcer(aid: int, db: Session = Depends(get_db)):
    obj = db.get(Announcer, aid)
    if not obj: raise HTTPException(404, "Not found")
    db.delete(obj); db.commit(); return {"ok": True}

@router.get("/photos")
def admin_list_photos(db: Session = Depends(get_db)):
    return db.query(Photo).order_by(Photo.id.desc()).all()

@router.patch("/photos/{pid}")
def admin_update_photo(pid: int, p: dict, db: Session = Depends(get_db)):
    obj = db.get(Photo, pid)
    if not obj: raise HTTPException(404, "Not found")
    for k, v in p.items():
        if hasattr(obj, k) and k != "id": setattr(obj, k, v)
    db.commit(); return {"ok": True}

@router.delete("/photos/{pid}")
def admin_delete_photo(pid: int, db: Session = Depends(get_db)):
    obj = db.get(Photo, pid)
    if not obj: raise HTTPException(404, "Not found")

    # Remove the file on disk if it's a static-seeded photo
    url = obj.url or ""
    if url.startswith("/static/"):
        rel = url[len("/static/"):]
        static_root = Path(__file__).resolve().parent.parent / "static"
        file_path = static_root / rel
        try:
            if file_path.exists() and file_path.is_file():
                file_path.unlink()
        except Exception:
            pass  # don't block the DB delete on file errors

    # Also clean up any uploaded file (legacy /uploads/...)
    if url.startswith("/uploads/"):
        try:
            upload_root = Path(settings.upload_dir).resolve()
            file_path = upload_root / url[len("/uploads/"):]
            if file_path.exists() and file_path.is_file():
                file_path.unlink()
        except Exception:
            pass

    db.delete(obj)
    db.commit()
    return {"ok": True}

@router.get("/condolences")
def admin_list_condolences(db: Session = Depends(get_db)):
    return db.query(Condolence).order_by(Condolence.created_at.desc()).all()

@router.patch("/condolences/{cid}")
def admin_update_condolence(cid: int, p: dict, db: Session = Depends(get_db)):
    obj = db.get(Condolence, cid)
    if not obj: raise HTTPException(404, "Not found")
    for k, v in p.items():
        if hasattr(obj, k) and k != "id": setattr(obj, k, v)
    db.commit(); return {"ok": True}

@router.delete("/condolences/{cid}")
def admin_delete_condolence(cid: int, db: Session = Depends(get_db)):
    obj = db.get(Condolence, cid)
    if not obj: raise HTTPException(404, "Not found")
    db.delete(obj); db.commit(); return {"ok": True}

class AnnouncementIn(BaseModel):
    title: str
    body: str
    published: bool = True

@router.get("/announcements")
def admin_list_announcements(db: Session = Depends(get_db)):
    return db.query(Announcement).order_by(Announcement.created_at.desc()).all()

@router.post("/announcements", status_code=201)
def admin_create_announcement(p: AnnouncementIn, db: Session = Depends(get_db)):
    obj = Announcement(title=p.title, body=p.body, published=p.published)
    db.add(obj); db.commit(); db.refresh(obj); return obj

@router.patch("/announcements/{nid}")
def admin_update_announcement(nid: int, p: dict, db: Session = Depends(get_db)):
    obj = db.get(Announcement, nid)
    if not obj: raise HTTPException(404, "Not found")
    for k, v in p.items():
        if hasattr(obj, k) and k != "id": setattr(obj, k, v)
    db.commit(); return {"ok": True}

@router.delete("/announcements/{nid}")
def admin_delete_announcement(nid: int, db: Session = Depends(get_db)):
    obj = db.get(Announcement, nid)
    if not obj: raise HTTPException(404, "Not found")
    db.delete(obj); db.commit(); return {"ok": True}

@router.get("/codes")
def admin_list_codes(db: Session = Depends(get_db)):
    return [{"id": c.id, "label": c.label, "role": c.role, "uses": c.uses, "max_uses": c.max_uses, "revoked": c.revoked} for c in db.query(AccessCode).all()]

@router.patch("/codes/{cid}/revoke")
def admin_revoke_code(cid: int, db: Session = Depends(get_db)):
    obj = db.get(AccessCode, cid)
    if not obj: raise HTTPException(404, "Not found")