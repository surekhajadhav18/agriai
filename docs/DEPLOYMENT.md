# AGRI-AI Deployment Guide

## Local Development

1. Start MongoDB locally or with Docker.
2. Install and run the AI service:

```bash
cd ai-model
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

3. Install and run the server:

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

Optional seed data:

```bash
npm run seed
```

4. Install and run the client:

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Docker

```bash
docker compose up --build
```

Services:

- Client: `http://localhost:5173`
- Server: `http://localhost:8080/api/health`
- AI model: `http://localhost:5001/health`
- MongoDB: `localhost:27017`

## Admin Account

Register with the email configured as `ADMIN_EMAIL`. That user is created with the `admin` role.

## Model Training

Place class folders under `ai-model/dataset/`, then run:

```bash
cd ai-model
python train.py
```

The trained model is saved to `ai-model/models/crop_disease_model.h5`.
