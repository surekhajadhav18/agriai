# AGRI-AI API Documentation

Base URL: `http://localhost:8080/api`

## Auth

- `POST /auth/register` creates a user and returns `{ token, user }`.
- `POST /auth/login` authenticates and returns `{ token, user }`.
- `POST /auth/refresh` exchanges a refresh token for a new access token.
- `POST /auth/logout` revokes the submitted refresh token.
- `POST /auth/forgot-password` generates a one-hour reset token.
- `POST /auth/reset-password/:token` sets a new password.
- `GET /auth/me` returns the active session user.

Use `Authorization: Bearer <token>` for protected routes.

## Predictions

- `POST /predictions` accepts multipart `image` and returns disease guidance.
- `GET /predictions` returns the signed-in user's history.
- `GET /predictions/analytics/me` returns chart data.
- `DELETE /predictions/:id` deletes a user-owned record.

## Contact

- `POST /contacts` stores contact form requests.
- `GET /admin/contacts` lists all contact requests.
- `PUT /admin/contacts/:id` marks requests pending or resolved.

## Admin

Admin routes require `role=admin`.

- `GET /admin/overview`
- `GET /admin/users`
- `POST /admin/users`
- `PUT /admin/users/:id`
- `DELETE /admin/users/:id`
- `GET /admin/predictions`
- `DELETE /admin/predictions/:id`
- `PUT /admin/settings`

## Weather

- `GET /weather?location=Pune` returns temperature, humidity, rain chance, wind speed, and forecast.

## AI Model

AI service URL: `http://localhost:5001`

- `GET /health`
- `POST /predict` with multipart `image`
