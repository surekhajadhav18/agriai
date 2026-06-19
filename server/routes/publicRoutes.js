import { Router } from 'express';
import { stats, weather } from '../controllers/publicController.js';

const router = Router();

router.get('/weather', weather);
router.get('/public/stats', stats);

export default router;
