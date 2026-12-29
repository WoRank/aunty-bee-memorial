from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from app.core.deps import get_db
from app.models.service_event import ServiceEvent
from app.schemas.content import ServiceOut
from app.services.calendar import build_ics

router = APIRouter(prefix="/api/services", tags=["services"])


@router.get("", response_model=list[ServiceOut])
def list_services(db: Session = Depends(get_db)):
    return db.query(ServiceEvent).order_by(ServiceEvent.order).all()


@router.get("/calendar.ics")
def calendar_ics(db: Session = Depends(get_db)):
    rows = db.query(ServiceEvent).order_by(ServiceEvent.order).all()
    events = [
        {
            "id": r.id,
            "title": r.title,
            "start_at": r.start_at,
            "end_at": r.end_at,
            "venue_name": r.venue_name,
        }
        for r in rows
    ]
    return Response(build_ics(events), media_type="text/calendar")