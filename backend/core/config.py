from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "ChordVibe API"
    SECRET_KEY: str = "super_secret_key_change_in_production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7 # 7 days
    
    # Standard sync database URL for simplicity in setup, fallback to sqlite locally if not provided
    DATABASE_URL: str = "sqlite:///./chordvibe.db"
    
    AUDD_API_TOKEN: str = "demo" # Provide actual key in .env

    class Config:
        env_file = ".env"

settings = Settings()
