from pydantic import BaseModel, Field


class RsvpIn(BaseModel):
    household_name: str = Field(min_length=2, max_length=200)
    guest_name: str = Field(min_length=2, max_length=200)
    phone: str | None = None
    email: str | None = None
    attending_count: int = Field(ge=1, le=50, default=1)
    events: list[str] = Field(default_factory=list)
    transport_needed: bool = False
    notes: str | None = None


class RsvpOut(BaseModel):
    id: int
    household_id: int
    guest_name: str
    attending_count: int
    events: list[str]
    email_sent: bool = False
    email_error: str | None = None

    model_config = {"from_attributes": True}