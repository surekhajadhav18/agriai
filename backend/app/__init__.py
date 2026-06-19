from pathlib import Path

from flask import Flask, jsonify
from sqlalchemy.exc import SQLAlchemyError

from app.config import Config
from app.extensions import cors, db, jwt, migrate
from app.utils.db_health import assert_database_ready


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)
    Path(app.config["UPLOAD_FOLDER"]).mkdir(parents=True, exist_ok=True)
    Path(app.instance_path).mkdir(parents=True, exist_ok=True)

    db.init_app(app)
    jwt.init_app(app)
    migrate.init_app(app, db)
    cors.init_app(app, resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}}, supports_credentials=True)

    from app.models import ContactMessage, Prediction, User
    from app.routes.auth import auth_bp
    from app.routes.contact import contact_bp
    from app.routes.health import health_bp
    from app.routes.prediction import prediction_bp

    app.register_blueprint(health_bp, url_prefix="/api/health")
    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(contact_bp, url_prefix="/api/contact")
    app.register_blueprint(prediction_bp, url_prefix="/api/predict")

    @jwt.unauthorized_loader
    def missing_token(error):
        app.logger.warning("JWT missing: %s", error)
        return jsonify({"success": False, "message": "Authentication token is required."}), 401

    @jwt.invalid_token_loader
    def invalid_token(error):
        app.logger.warning("JWT invalid: %s", error)
        return jsonify({"success": False, "message": "Authentication token is invalid."}), 422

    @app.errorhandler(404)
    def not_found(_):
        return jsonify({"success": False, "message": "Route not found."}), 404

    @app.errorhandler(413)
    def too_large(_):
        return jsonify({"success": False, "message": "Uploaded file is too large."}), 413

    @app.errorhandler(500)
    def server_error(error):
        app.logger.exception("Unhandled server error: %s", error)
        return jsonify({"success": False, "message": "Internal server error."}), 500

    with app.app_context():
        if app.config["STARTUP_DB_CHECK"] and not app.config.get("TESTING"):
            assert_database_ready(app, db)
        try:
            db.create_all()
        except SQLAlchemyError as exc:
            app.logger.exception("Automatic table creation failed")
            if not app.config.get("TESTING"):
                raise RuntimeError("Database tables could not be initialized. Verify DATABASE_URL and MySQL permissions.") from exc

    return app
