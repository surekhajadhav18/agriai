from flask import Blueprint, current_app, jsonify

from app.extensions import db
from app.utils.db_health import assert_database_ready

health_bp = Blueprint("health", __name__)


@health_bp.get("/")
def health():
    return jsonify({"success": True, "status": "ok"}), 200


@health_bp.get("/db")
def db_health():
    try:
        status = assert_database_ready(current_app, db)
        return jsonify({"success": True, "database": status.__dict__}), 200
    except RuntimeError as exc:
        return jsonify({"success": False, "message": str(exc)}), 500
