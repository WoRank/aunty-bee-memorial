from fastapi import APIRouter, Depends, File, UploadFile, HTTPException
from sqlalchemy.orm import Session

from app.core.deps import get_db, get_current_user, require_roles
from app.models.photo import Photo
from app.schemas.content import PhotoOut
from app.services.images import make_thumb, to_webp
from app.services.storage import get_storage

router = APIRouter(prefix="/api/gallery", tags=["gallery"])


@router.get("", response_model=list[PhotoOut])
def list_photos(album: str = "public", db: Session = Depends(get_db), user=Depends(get_current_user)):
    if album == "family" and user["role"] not in ("family", "admin", "superadmin"):
        raise HTTPException(403, "Family album is restricted")
    q = db.query(Photo).filter(Photo.approved == True)  # noqa: E712
    q = q.filter(Photo.album == album)
    return q.order_by(Photo.order).all()


@router.post("", response_model=PhotoOut, status_code=201)
def upload_photo(
    file: UploadFile = File(...),
    caption: str | None = None,
    album: str = "public",
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    raw = file.file.read()
    if len(raw) > 8 * 1024 * 1024:
        raise HTTPException(413, "Image too large (max 8MB)")
    storage = get_storage()
    main = storage.save(to_webp(raw))
    thumb = storage.save(make_thumb(raw))
    photo = Photo(
        url=main, thumb_url=thumb, caption=caption, album=album,
        uploaded_by=user["id"], approved=(user["role"] in ("family", "admin", "superadmin")),
    )
    db.add(photo)
    db.commit()
    db.refresh(photo)
    return photo


@router.post("/{photo_id}/approve", dependencies=[Depends(require_roles("admin", "superadmin"))])
def approve_photo(photo_id: int, db: Session = Depends(get_db)):
    photo = db.get(Photo, photo_id)
    if not photo:
        raise HTTPException(404, "Photo not found")
    photo.approved = True
    db.commit()
    return {"ok": True}