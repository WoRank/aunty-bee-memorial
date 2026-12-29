import csv
import io

from fastapi import APIRouter, Depends, Response, HTTPException
from sqlalchemy.orm import Session

from app.core.deps import get_db, require_roles
from app.models.household import Household
from app.models.rsvp import Rsvp

router = APIRouter(prefix="/api/admin", tags=["admin"],
                   dependencies=[Depends(require_roles("admin", "superadmin"))])


@router.get("/rsvp/export")
def export_rsvp(db: Session = Depends(get_db)):
    rows = (
        db.query(Rsvp, Household)
        .join(Household, Rsvp.household_id == Household.id)
        .order_by(Rsvp.created_at)
        .all()
    )
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(["id", "household", "guest", "phone", "count", "events", "transport", "notes"])
    for rsvp, household in rows:
        writer.writerow([
            rsvp.id, household.name, rsvp.guest_name, rsvp.phone or "",
            rsvp.attending_count, rsvp.events, rsvp.transport_needed, rsvp.notes or "",
        ])
    return Response(buf.getvalue(), media_type="text/csv",
                    headers={"Content-Disposition": "attachment; filename=rsvp.csv"})
from app.models.condolence import Condolence
from app.models.tribute import Tribute
from app.schemas.condolence import CondolenceOut


@router.get("/condolences/pending", response_model=list[CondolenceOut])
def pending_condolences(db: Session = Depends(get_db)):
    return (
        db.query(Condolence)
        .filter(Condolence.approved == False)  # noqa: E712
        .order_by(Condolence.created_at.desc())
        .all()
    )


