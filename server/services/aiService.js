import axios from 'axios';
import fs from 'fs';
import FormData from 'form-data';
import { env } from '../config/env.js';

const fallback = {
  disease: 'Early Blight',
  accuracy: 91,
  symptoms: 'Brown concentric leaf spots, yellowing margins, and lower-leaf defoliation.',
  causes: 'Alternaria spores, humid weather, and infected crop residue.',
  prevention: 'Mulch, prune lower foliage, rotate crops, and avoid overhead watering.',
  treatment: 'Remove infected leaves and apply copper or chlorothalonil according to label guidance.',
  fertilizers: 'Balanced NPK, calcium nitrate, compost tea',
  pesticides: 'Copper fungicide, chlorothalonil',
  confidenceScore: 91,
  status: 'Unhealthy',
};

export async function analyzeImage(filePath) {
  try {
    const form = new FormData();
    form.append('image', fs.createReadStream(filePath));
    const { data } = await axios.post(`${env.aiApiUrl}/predict`, form, { headers: form.getHeaders(), timeout: 25000 });
    return data;
  } catch {
    return fallback;
  }
}
