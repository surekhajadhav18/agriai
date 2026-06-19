INSERT INTO users (name, email, password_hash, role)
VALUES ('AgriAI Demo User', 'demo@agriai.local', '$2b$12$9sctB9m6HKZp8Y2UOGDyneSA4nKlxLluGnk12BNCvOAROc8tXjZi6', 'user')
ON DUPLICATE KEY UPDATE email = email;
