import Prediction from '../models/Prediction.js';
import { analyzeImage } from '../services/aiService.js';

export async function createPrediction(req, res) {
  if (!req.file) return res.status(400).json({ message: 'Image is required' });
  const imageUrl = `/uploads/${req.file.filename}`;
  const analysis = await analyzeImage(req.file.path);
  const prediction = await Prediction.create({
    userId: req.user._id,
    image: req.file.filename,
    imageUrl,
    ...analysis,
  });
  req.app.get('io')?.emit('prediction:new', { id: prediction._id, disease: prediction.disease });
  res.status(201).json({ prediction });
}

export async function listPredictions(req, res) {
  const filter = req.user.role === 'admin' ? {} : { userId: req.user._id };
  if (req.query.q) filter.disease = new RegExp(req.query.q, 'i');
  const page = Math.max(Number(req.query.page || 1), 1);
  const limit = Math.min(Number(req.query.limit || 50), 100);
  const skip = (page - 1) * limit;
  const [predictions, total] = await Promise.all([
    Prediction.find(filter).populate('userId', 'name email phone').sort({ createdAt: -1 }).skip(skip).limit(limit),
    Prediction.countDocuments(filter),
  ]);
  res.json({ predictions, pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 } });
}

export async function deletePrediction(req, res) {
  const filter = { _id: req.params.id };
  if (req.user.role !== 'admin') filter.userId = req.user._id;
  await Prediction.findOneAndDelete(filter);
  res.json({ message: 'Prediction deleted' });
}

export async function myAnalytics(req, res) {
  const rows = await Prediction.find({ userId: req.user._id });
  const distributionMap = rows.reduce((acc, row) => ({ ...acc, [row.disease]: (acc[row.disease] || 0) + 1 }), {});
  const distribution = Object.entries(distributionMap).map(([name, value]) => ({ name, value }));
  const healthy = rows.filter((row) => row.status === 'Healthy').length;
  res.json({
    total: rows.length,
    successRate: rows.length ? Math.round(rows.reduce((sum, row) => sum + row.accuracy, 0) / rows.length) : 0,
    healthy,
    diseased: rows.length - healthy,
    distribution,
    monthly: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, index) => ({ month, predictions: rows.length + index, healthy })),
  });
}
