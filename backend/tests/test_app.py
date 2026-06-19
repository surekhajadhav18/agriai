import io
import unittest

from PIL import Image

from app import create_app
from app.config import TestConfig
from app.extensions import db


def make_image():
    image = Image.new("RGB", (32, 32), color=(40, 130, 60))
    stream = io.BytesIO()
    image.save(stream, format="PNG")
    stream.seek(0)
    return stream


class AgriAITestCase(unittest.TestCase):
    def setUp(self):
        self.app = create_app(TestConfig)
        self.client = self.app.test_client()
        with self.app.app_context():
            db.create_all()

    def tearDown(self):
        with self.app.app_context():
            db.session.remove()
            db.drop_all()

    def register(self):
        return self.client.post("/api/auth/register", json={"name": "Test Farmer", "email": "farmer@example.com", "password": "Password123"})

    def login_token(self):
        self.register()
        response = self.client.post("/api/auth/login", json={"email": "farmer@example.com", "password": "Password123"})
        return response.get_json()["access_token"]

    def test_database_connection(self):
        self.assertEqual(self.client.get("/api/health/db").status_code, 200)

    def test_registration(self):
        response = self.register()
        self.assertEqual(response.status_code, 201)
        self.assertTrue(response.get_json()["success"])
        duplicate = self.register()
        self.assertEqual(duplicate.status_code, 409)

    def test_login(self):
        self.register()
        response = self.client.post("/api/auth/login", json={"email": "farmer@example.com", "password": "Password123"})
        self.assertEqual(response.status_code, 200)
        self.assertIn("access_token", response.get_json())
        bad = self.client.post("/api/auth/login", json={"email": "farmer@example.com", "password": "wrong"})
        self.assertEqual(bad.status_code, 401)

    def test_contact_form(self):
        response = self.client.post("/api/contact/", json={"name": "Anita", "email": "anita@example.com", "subject": "Support", "message": "Please review my crop."})
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.get_json()["message"], "Your message has been sent successfully.")

    def test_prediction_endpoint(self):
        token = self.login_token()
        response = self.client.post(
            "/api/predict/",
            headers={"Authorization": f"Bearer {token}"},
            data={"image": (make_image(), "leaf.png")},
            content_type="multipart/form-data",
        )
        self.assertEqual(response.status_code, 201)
        self.assertIn("treatment", response.get_json()["prediction"])


if __name__ == "__main__":
    unittest.main()
