from datetime import datetime
from pydantic import BaseModel, Field


class AnnouncementIn(BaseModel):
    title: str = Field(min_length=2, max_length=200)
    body: str = Field(min_length=2)
    push_at: datetime | None = None
    published: bool = True


class AnnouncementOut(BaseModel):
    id: int
    title: str
    body: str
    push_at: datetime | None
    published: bool
    created_at: datetime

    model_config = {"from_attributes": True}