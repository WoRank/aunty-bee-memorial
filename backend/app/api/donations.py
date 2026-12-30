import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, Field
from app.core.deps import get_db, require_roles
from app.models.donation import Donation

router = APIRouter(prefix="/api/donations", tags=["donations"])


class DonationItem(BaseModel):
    item: str
    amount: float = Field(ge=0)


class DonationIn(BaseModel):
    donor_name: str = Field(min_length=2, max_length=200)
    phone: str | None = None
    email: str | None = None
    items: list[DonationItem]
    note: str | None = None
    method: str | None = "momo"


@router.post("", status_code=201)
def create_donation(payload: DonationIn, db: Session = Depends(get_db)):
    grand_total = round(sum(i.amount for i in payload.items), 2)
    if grand_total <= 0:
        raise HTTPException(400, "Total must be greater than zero")

    donation = Donation(
        donor_name=payload.donor_name,
        phone=payload.phone,
        email=payload.email,
        items=json.dumps([i.model_dump() for i in payload.items]),
        grand_total=grand_total,
        note=payload.note,
        method=payload.method,
    )
    db.add(donation)
    db.commit()
    db.refresh(donation)
    return {
        "id": donation.id,
        "grand_total": float(donation.grand_total),
        "status": donation.status,
        "message": "Thank you. The family will reach out to confirm payment details.",
    }


@router.get("", dependencies=[Depends(require_roles("admin", "superadmin"))])
def list_donations(db: Session = Depends(get_db)):
    rows = db.query(Donation).order_by(Donation.created_at.desc()).all()
    out = []
    total = 0.0
    for d in rows:
        try:
            items = json.loads(d.items or "[]")
        except Exception:
            items = []
        total += float(d.grand_total or 0)
        out.append({
            "id": d.id,
            "donor_name": d.donor_name,
            "phone": d.phone,
            "email": d.email,
            "items": items,
            "grand_total": float(d.grand_total or 0),
            "note": d.note,
            "method": d.method,
            "status": d.status,
            "created_at": d.created_at,
        })
    return {"donations": out, "total": round(total, 2), "count": len(out)}


@router.get("/summary")
def donation_summary(db: Session = Depends(get_db)):
    from sqlalchemy import func
    count = db.query(func.count(Donation.id)).scalar() or 0
    total = db.query(func.coalesce(func.sum(Donation.grand_total), 0)).scalar() or 0
    return {"count": int(count), "total": float(total)}


@router.patch("/{donation_id}", dependencies=[Depends(require_roles("admin", "superadmin"))])
def update_donation(donation_id: int, payload: dict, db: Session = Depends(get_db)):
    obj = db.get(Donation, donation_id)
    if not obj:
        raise HTTPException(404, "Not found")
    for k, v in payload.items():
        if hasattr(obj, k) and k != "id":
            setattr(obj, k, v)
    db.commit()
    return {"ok": True}


@router.delete("/{donation_id}", dependencies=[Depends(require_roles("admin", "superadmin"))])
def delete_donation(donation_id: int, db: Session = Depends(get_db)):
    obj = db.get(Donation, donation_id)
    if not obj:
        raise HTTPException(404, "Not found")
    db.delete(obj)
    db.commit()
    return {"ok": True}
