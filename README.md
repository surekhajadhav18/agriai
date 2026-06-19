# AGRI-AI

AGRI-AI is a production-ready crop disease prediction system with a React/Vite client, Node/Express API, MongoDB persistence, and a Flask/TensorFlow CNN inference service.

## Modules

- Public site: home, about, contact, weather widget, testimonials-style showcase, workflow, statistics, CTA, footer.
- Authentication: registration, login, remember me, logout, JWT sessions, bcrypt password hashing, RBAC.
- User dashboard: prediction cards, weather, health tips, new prediction, history, analytics, profile, settings.
- AI prediction: JPG/PNG/JPEG upload, CNN service call, symptoms, causes, prevention, treatment, fertilizers, pesticides, confidence, charts, loading state.
- Admin panel: users, predictions, contacts, analytics, activity feed, settings.
- Theme: dark/light mode with local storage persistence.
- Deployment: Dockerfiles, `docker-compose.yml`, env examples, API docs, deployment guide.

## Folder Structure

```text
AGRI-AI/
├── client/
├── server/
├── ai-model/
├── docs/
├── docker/
├── .env.example
├── README.md
└── docker-compose.yml
```

The previous Flask/MySQL prototype remains in `backend/`, `frontend/`, and `database/` for reference; the requested production stack is in `client/`, `server/`, and `ai-model/`.

## Quick Start

```bash
docker compose up --build
```

Open:

- Client: `http://localhost:5173`
- API health: `http://localhost:8080/api/health`
- AI health: `http://localhost:5001/health`

## Manual Development

```bash
cd ai-model && pip install -r requirements.txt && python app.py
cd server && npm install && npm run dev
cd client && npm install && npm run dev
```

Seed demo accounts and sample records after MongoDB is running:

```bash
cd server
npm run seed
```

Demo credentials:

- Admin: `admin@agriai.local` / `Admin@12345`
- User: `farmer@agriai.local` / `Farmer@12345`

## Documentation

- [API docs](docs/API.md)
- [Deployment guide](docs/DEPLOYMENT.md)
