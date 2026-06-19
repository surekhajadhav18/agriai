import mongoose from 'mongoose';

const predictionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  image: { type: String, required: true },
  imageUrl: String,
  diseaseImage: String,
  disease: { type: String, required: true },
  accuracy: { type: Number, required: true },
  symptoms: String,
  causes: String,
  prevention: String,
  treatment: String,
  fertilizers: String,
  pesticides: String,
  confidenceScore: Number,
  status: { type: String, enum: ['Healthy', 'Unhealthy'], default: 'Unhealthy' },
}, { timestamps: true });

export default mongoose.model('Prediction', predictionSchema);
