import re

ALLOWED_IMAGE_MIMES = {"image/jpeg", "image/png", "image/webp"}


def valid_email(value):
    return bool(value and re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", value))


def valid_password(value):
    return bool(value and len(value) >= 8)


def validate_image_upload(file):
    if not file or not file.filename:
        return False, "Image file is required"
    if file.mimetype not in ALLOWED_IMAGE_MIMES:
        return False, "Only JPEG, PNG, and WebP images are allowed"
    return True, None
