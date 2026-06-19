import os
import secrets
import shutil
from datetime import timedelta
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parents[1]
ENV_PATH = BASE_DIR / ".env"
ENV_EXAMPLE_PATH = BASE_DIR / ".env.example"

if not ENV_PATH.exists() and ENV_EXAMPLE_PATH.exists():
    shutil.copyfile(ENV_EXAMPLE_PATH, ENV_PATH)

load_dotenv(ENV_PATH)


def env(name, default=None):
    value = os.getenv(name)
    return value if value not in (None, "") else default


class Config:
    SECRET_KEY = env("SECRET_KEY", secrets.token_urlsafe(32))
    JWT_SECRET_KEY = env("JWT_SECRET_KEY", secrets.token_urlsafe(32))
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=2)
    SQLALCHEMY_DATABASE_URI = env("DATABASE_URL", "sqlite:///" + str(BASE_DIR / "instance" / "agriai_dev.sqlite3"))
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {"pool_pre_ping": True, "pool_recycle": 280}
    CORS_ORIGINS = [origin.strip() for origin in env("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174").split(",") if origin.strip()]
    UPLOAD_FOLDER = str(BASE_DIR / env("UPLOAD_FOLDER", "uploads"))
    MAX_CONTENT_LENGTH = 6 * 1024 * 1024
    STARTUP_DB_CHECK = env("STARTUP_DB_CHECK", "true").lower() in {"1", "true", "yes", "on"}
    MODEL_PATH = str(BASE_DIR / env("MODEL_PATH", "ml/model/agriai_model.h5"))


class TestConfig(Config):
    TESTING = True
    SQLALCHEMY_DATABASE_URI = "sqlite:///:memory:"
    STARTUP_DB_CHECK = False
    UPLOAD_FOLDER = "/tmp/agriai-test-uploads"
    JWT_SECRET_KEY = "test-secret-key-that-is-long-enough"
    SECRET_KEY = "test-app-secret-key-that-is-long-enough"
