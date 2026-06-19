import Prediction from '../models/Prediction.js';
import User from '../models/User.js';
import { getWeather } from '../services/weatherService.js';

export async function weather(req, res) {
  res.json(await getWeather(req.query.location || 'Pune'));
}

export async function stats(req, res) {
  const [users, predictions] = await Promise.all([User.countDocuments(), Prediction.countDocuments()]);
  res.json({ users, predictions, modelConfidence: 93, supportedCrops: 5 });
}
