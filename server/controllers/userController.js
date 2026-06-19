import User from '../models/User.js';
import Prediction from '../models/Prediction.js';
import { sanitizeUser } from '../services/tokenService.js';

export async function updateMe(req, res) {
  const updates = (({ name, email, phone }) => ({ name, email, phone }))(req.body);
  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
  res.json({ user: sanitizeUser(user) });
}

export async function changePassword(req, res) {
  const user = await User.findById(req.user._id).select('+password');
  if (!(await user.comparePassword(req.body.currentPassword))) return res.status(400).json({ message: 'Current password is incorrect' });
  user.password = req.body.newPassword;
  await user.save();
  res.json({ message: 'Password changed' });
}

export async function withStats(req, res) {
  const predictionCount = await Prediction.countDocuments({ userId: req.user._id });
  res.json({ user: { ...sanitizeUser(req.user), predictionCount } });
}
