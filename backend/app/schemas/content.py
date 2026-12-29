from datetime import datetime
from pydantic import BaseModel


class ServiceOut(BaseModel):
    id: int
    title: str
    type: str
    start_at: datetime
    end_at: datetime | None
    venue_name: str
    address: str | None
    lat: float | None
    lng: float | None
    dress_code: str | None
    notes: str | None
    is_no_wake_keeping: bool

    model_config = {"from_attributes": True}


class TributeOut(BaseModel):
    id: int
    author_group: str
    title: str
    scripture_ref: str | None
    scripture_text: str | None
    body: str
    image_url: str | None
    order: int

    model_config = {"from_attributes": True}


class BiographyOut(BaseModel):
    id: int
    year: str
    title: str
    body: str
    order: int

    model_config = {"from_attributes": True}


class AnnouncerOut(BaseModel):
    id: int
    title: str
    name: str
    role: str
    order: int

    model_config = {"from_attributes": True}


class PhotoOut(BaseModel):
    id: int
    url: str
    thumb_url: str | None
    caption: str | None
    album: str
    approved: bool
    order: int

    model_config = {"from_attributes": True}