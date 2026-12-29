from datetime import datetime
from pydantic import BaseModel, Field


class CondolenceIn(BaseModel):
    name: str = Field(min_length=2, max_length=160)
    message: str = Field(min_length=5, max_length=2000)
    honeypot: str | None = None  # must be empty


class CondolenceOut(BaseModel):
    id: int
    name: str
    message: str
    created_at: datetime

    model_config = {"from_attributes": True}