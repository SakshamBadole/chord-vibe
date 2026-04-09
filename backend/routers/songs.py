from fastapi import APIRouter, Depends, UploadFile, File
import schemas
from services import audio_handler

router = APIRouter(prefix="/songs", tags=["songs"])

@router.post("/detect", response_model=schemas.SongDetectResult)
async def detect_song(file: UploadFile = File(...)):
    # Read file bytes
    file_bytes = await file.read()
    
    # Send to audio handler (mock or real audd.io API)
    result = await audio_handler.detect_song_from_audio(file_bytes)
    
    # We will pretend the audio handler automatically fetches lyrics and chords
    # or append them to the result.
    
    return result
