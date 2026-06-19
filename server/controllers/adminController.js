import Contact from '../models/Contact.js';
import Prediction from '../models/Prediction.js';
import Setting from '../models/Setting.js';
import User from '../models/User.js';

export async function overview(req, res) {
  const [totalUsers, activeUsers, totalPredictions, totalContacts, predictions] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ status: 'active' }),
    Prediction.countDocuments(),
    Contact.countDocuments(),
    Prediction.find().sort({ createdAt: -1 }).limit(10),
  ]);
  const diseaseMap = predictions.reduce((acc, row) => ({ ...acc, [row.disease]: (acc[row.disease] || 0) + 1 }), {});
  res.json({
    totalUsers,
    activeUsers,
    totalPredictions,
    totalContacts,
    totalDiseases: Object.keys(diseaseMap).length,
    diseaseStats: Object.entries(diseaseMap).map(([name, value]) => ({ name, value })),
    dailyPredictions: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((month, index) => ({ month, predictions: totalPredictions + index, healthy: index + 3 })),
    activity: predictions.map((row) => `${row.disease} detected at ${row.createdAt.toLocaleString()}`),
  });
}

export async function listUsers(req, res) {
  const query = req.query.q ? { $or: [{ name: new RegExp(req.query.q, 'i') }, { email: new RegExp(req.query.q, 'i') }] } : {};
  const users = await User.find(query).sort({ createdAt: -1 });
  res.json({ users });
}

export async function createUser(req, res) {
  const user = await User.create(req.body);
  res.status(201).json({ user });
}

export async function updateUser(req, res) {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.json({ user });
}

export async function deleteUser(req, res) {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User deleted' });
}

export async function saveSettings(req, res) {
  await Setting.findOneAndUpdate({ key: 'site' }, { value: req.body }, { upsert: true, new: true });
  res.json({ message: 'Settings saved' });
}
