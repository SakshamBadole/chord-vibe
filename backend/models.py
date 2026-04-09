from sqlalchemy import Column, Integer, String, Text
from core.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)

class Song(Base):
    __tablename__ = "songs"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    artist = Column(String, index=True)
    lyrics = Column(Text, nullable=True)
    chords = Column(Text, nullable=True)
    user_id = Column(Integer, index=True, nullable=True) # If we want to link history to users
