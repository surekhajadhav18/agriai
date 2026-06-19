from flask import Blueprint, current_app, jsonify, request
from sqlalchemy.exc import SQLAlchemyError

from app.extensions import db
from app.models.contact import ContactMessage
from app.utils.validators import valid_email

contact_bp = Blueprint("contact", __name__)


@contact_bp.post("/")
def submit_contact():
    payload = request.get_json(silent=True) or {}
    name = (payload.get("name") or "").strip()
    email = (payload.get("email") or "").lower().strip()
    subject = (payload.get("subject") or "General inquiry").strip()
    message = (payload.get("message") or "").strip()
    if not name or not valid_email(email) or not message:
        return jsonify({"success": False, "message": "Name, valid email, and message are required."}), 400
    try:
        contact = ContactMessage(name=name, email=email, subject=subject, message=message)
        db.session.add(contact)
        db.session.commit()
        return jsonify({"success": True, "message": "Your message has been sent successfully.", "contact": contact.to_dict()}), 201
    except SQLAlchemyError:
        db.session.rollback()
        current_app.logger.exception("Contact database error for %s", email)
        return jsonify({"success": False, "message": "Contact message could not be saved."}), 500
