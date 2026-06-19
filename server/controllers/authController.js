import { body } from 'express-validator';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import User from '../models/User.js';
import { signRefreshToken, signToken, sanitizeUser } from '../services/tokenService.js';

export const registerRules = [
  body('name').trim().notEmpty(),
  body('email').isEmail().normalizeEmail(),
  body('phone').trim().isLength({ min: 7 }),
  body('password').isStrongPassword({ minLength: 8, minSymbols: 1, minNumbers: 1, minUppercase: 1 }),
];

export async function register(req, res) {
  const { name, email, phone, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Email already registered' });
  const role = email === process.env.ADMIN_EMAIL ? 'admin' : 'user';
  const user = await User.create({ name, email, phone, password, role });
  const refreshToken = signRefreshToken(user);
  user.refreshTokens.push({ token: refreshToken });
  await user.save();
  res.status(201).json({ token: signToken(user), refreshToken, user: sanitizeUser(user) });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) return res.status(401).json({ message: 'Invalid credentials' });
  if (user.status !== 'active') return res.status(403).json({ message: 'Account inactive' });
  const refreshToken = signRefreshToken(user);
  user.refreshTokens.push({ token: refreshToken });
  await user.save();
  res.json({ token: signToken(user), refreshToken, user: sanitizeUser(user) });
}

export async function me(req, res) {
  res.json({ user: sanitizeUser(req.user) });
}

export async function refresh(req, res) {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ message: 'Refresh token required' });
  const decoded = jwt.verify(refreshToken, env.jwtSecret);
  if (decoded.type !== 'refresh') return res.status(401).json({ message: 'Invalid refresh token' });
  const user = await User.findOne({ _id: decoded.id, 'refreshTokens.token': refreshToken });
  if (!user || user.status !== 'active') return res.status(401).json({ message: 'Invalid refresh token' });
  res.json({ token: signToken(user), user: sanitizeUser(user) });
}

export async function logout(req, res) {
  const { refreshToken } = req.body;
  if (refreshToken && req.user) {
    req.user.refreshTokens = req.user.refreshTokens.filter((item) => item.token !== refreshToken);
    await req.user.save();
  }
  res.json({ message: 'Logged out' });
}

export async function forgotPassword(req, res) {
  const user = await User.findOne({ email: req.body.email });
  if (user) {
    const rawToken = crypto.randomBytes(24).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(rawToken).digest('hex');
    user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
    await user.save();
    return res.json({ message: 'Password reset token generated', resetToken: rawToken });
  }
  res.json({ message: 'If the email exists, a reset link will be sent.' });
}

export async function resetPassword(req, res) {
  const token = crypto.createHash('sha256').update(req.params.token).digest('hex');
  const user = await User.findOne({ resetPasswordToken: token, resetPasswordExpires: { $gt: new Date() } }).select('+password');
  if (!user) return res.status(400).json({ message: 'Invalid or expired reset token' });
  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();
  res.json({ message: 'Password reset complete' });
}
