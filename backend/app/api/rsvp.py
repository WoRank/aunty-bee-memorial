from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.deps import get_db, get_current_user
from app.models.household import Household
from app.models.rsvp import Rsvp
from app.schemas.rsvp import RsvpIn, RsvpOut
from app.services.email import send_rsvp_confirmation

router = APIRouter(prefix="/api/rsvp", tags=["rsvp"])


@router.post("", response_model=RsvpOut, status_code=201)
def create_rsvp(payload: RsvpIn, db: Session = Depends(get_db), user=Depends(get_current_user)):
    household = Household(name=payload.household_name, phone=payload.phone)
    db.add(household)
    db.flush()

    rsvp = Rsvp(
        household_id=household.id,
        guest_name=payload.guest_name,
        phone=payload.phone,
        attending_count=payload.attending_count,
        events=",".join(payload.events),
        transport_needed=payload.transport_needed,
        notes=payload.notes,
    )
    db.add(rsvp)
    db.commit()
    db.refresh(rsvp)

        # Send confirmation email if provided (fire-and-forget — don't block RSVP on email failure)
    email_sent = False
    email_error = None
    if payload.email:
        email_sent, email_error = send_rsvp_confirmation(
            to_email=payload.email,
            guest_name=payload.guest_name,
            household_name=payload.household_name,
            attending_count=payload.attending_count,
            events=payload.events,
            transport_needed=payload.transport_needed,
        )

    return RsvpOut(
        id=rsvp.id,
        household_id=rsvp.household_id,
        guest_name=rsvp.guest_name,
        attending_count=rsvp.attending_count,
        events=[e for e in rsvp.events.split(",") if e],
        email_sent=email_sent,
        email_error=email_error,
    )