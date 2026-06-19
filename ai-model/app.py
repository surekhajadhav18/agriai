from pathlib import Path
from tempfile import NamedTemporaryFile

from flask import Flask, jsonify, request
from flask_cors import CORS

from predict import predict_image

app = Flask(__name__)
CORS(app)


@app.get("/health")
def health():
    return jsonify({"status": "ok", "service": "agriai-ai-model"})


@app.post("/predict")
def predict():
    image = request.files.get("image")
    if not image:
        return jsonify({"message": "image file is required"}), 400
    suffix = Path(image.filename).suffix or ".jpg"
    with NamedTemporaryFile(suffix=suffix, delete=True) as tmp:
        image.save(tmp.name)
        return jsonify(predict_image(tmp.name))


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
