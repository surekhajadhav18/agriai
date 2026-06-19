import { Router } from 'express';
import { createPrediction, deletePrediction, listPredictions, myAnalytics } from '../controllers/predictionController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = Router();

router.get('/', protect, listPredictions);
router.get('/analytics/me', protect, myAnalytics);
router.post('/', protect, upload.single('image'), createPrediction);
router.delete('/:id', protect, deletePrediction);

export default router;
