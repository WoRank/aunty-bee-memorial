from pydantic import BaseModel, Field


class CodeLogin(BaseModel):
    code: str = Field(min_length=4, max_length=64)
    name: str | None = None


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    role: str
    name: str


class AccessCodeCreate(BaseModel):
    code: str = Field(min_length=4, max_length=64)
    label: str = "General"
    role: str = "guest"
    max_uses: int | None = None