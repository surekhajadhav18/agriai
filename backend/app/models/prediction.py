from datetime import datetime, timezone

from app.extensions import db


class Prediction(db.Model):
    __tablename__ = "predictions"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id", ondelete="SET NULL"))
    image_path = db.Column(db.String(255), nullable=False)
    crop = db.Column(db.String(80), nullable=False)
    disease = db.Column(db.String(140), nullable=False)
    confidence = db.Column(db.Float, nullable=False)
    treatment = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))

    def to_dict(self):
        return {
            "id": self.id,
            "image_path": self.image_path,
            "crop": self.crop,
            "disease": self.disease,
            "confidence": self.confidence,
            "treatment": self.treatment,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }
