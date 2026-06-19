import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
}

export function signRefreshToken(user) {
  return jwt.sign({ id: user._id, type: 'refresh' }, env.jwtSecret, { expiresIn: '30d' });
}

export function sanitizeUser(user) {
  const object = user.toObject ? user.toObject() : user;
  delete object.password;
  return object;
}
