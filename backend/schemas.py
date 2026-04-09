from pydantic import BaseModel, EmailStr
from typing import Optional

# User Schemas
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: str

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

# Song Schemas
class SongDetectResult(BaseModel):
    title: str
    artist: str
    lyrics: Optional[str] = None
    chords: Optional[str] = None
    capo: Optional[str] = None
    strumming: Optional[str] = None
