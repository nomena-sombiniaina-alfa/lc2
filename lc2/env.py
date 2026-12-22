from pydantic_settings import BaseSettings
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

class Setting(BaseSettings):
    DEBUG: bool
    SECRET_KEY: str
    ALLOWED_ORIGINS: list[str]
    ALLOWED_HOSTS: list[str]
    STALE_TIME_DELTA: int = 10
    DEAD_TIME_DELTA: int = 500

    class Config:
        env_file = BASE_DIR/'.env'
        env_file_encoding = "utf-8"
        case_sensitive = True


env = Setting()