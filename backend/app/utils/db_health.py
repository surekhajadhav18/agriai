from dataclasses import dataclass

from sqlalchemy import text
from sqlalchemy.engine import make_url


@dataclass(frozen=True)
class DatabaseStatus:
    driver: str
    username: str
    host: str
    database: str
    safe_url: str


def inspect_database_url(database_url):
    if not database_url:
        raise RuntimeError("DATABASE_URL is empty. Set it in backend/.env.")
    url = make_url(database_url)
    return DatabaseStatus(
        driver=url.drivername,
        username=url.username or "",
        host=url.host or "local-file",
        database=url.database or "",
        safe_url=url.render_as_string(hide_password=True),
    )


def assert_database_ready(app, db):
    status = inspect_database_url(app.config["SQLALCHEMY_DATABASE_URI"])
    app.logger.info("Database startup check: %s", status.safe_url)
    try:
        with db.engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        app.logger.info("Database connection verified: %s", status.safe_url)
        return status
    except Exception as exc:
        app.logger.exception("Database connection failed: %s", status.safe_url)
        raise RuntimeError(
            "Database connection failed. Check DATABASE_URL in backend/.env. "
            "Expected MySQL format: mysql+pymysql://USERNAME:PASSWORD@localhost/agriai_db. "
            f"Current URL: {status.safe_url}"
        ) from exc
