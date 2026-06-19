import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: process.env.PORT || 8080,
  jwtSecret: process.env.JWT_SECRET || 'replace-this-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  aiApiUrl: process.env.AI_API_URL || 'http://localhost:5001',
  uploadsUrl: process.env.UPLOADS_URL || '/uploads',
  weatherApiKey: process.env.WEATHER_API_KEY || '',
};
