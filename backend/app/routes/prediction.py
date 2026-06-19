import os
from uuid import uuid4

from flask import Blueprint, current_app, jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required
from sqlalchemy.exc import SQLAlchemyError
from werkzeug.utils import secure_filename

from app.extensions import db
from app.models.prediction import Prediction
from app.services.prediction_service import predict_leaf
from app.utils.validators import validate_image_upload

prediction_bp = Blueprint("prediction", __name__)


@prediction_bp.post("/")
@jwt_required()
def predict():
    file = request.files.get("image")
    valid, error = validate_image_upload(file)
    if not valid:
        return jsonify({"success": False, "message": error}), 400
    filename = f"{uuid4().hex}_{secure_filename(file.filename)}"
    upload_path = os.path.join(current_app.config["UPLOAD_FOLDER"], filename)
    file.save(upload_path)
    result = predict_leaf(upload_path, current_app.config.get("MODEL_PATH"))
    try:
        record = Prediction(
            user_id=int(get_jwt_identity()),
            image_path=f"/uploads/{filename}",
            crop=result["crop"],
            disease=result["disease"],
            confidence=result["confidence"],
            treatment=result["treatment"],
        )
        db.session.add(record)
        db.session.commit()
        return jsonify({"success": True, "prediction": result, "record": record.to_dict()}), 201
    except SQLAlchemyError:
        db.session.rollback()
        current_app.logger.exception("Prediction database error")
        return jsonify({"success": False, "message": "Prediction could not be saved."}), 500
