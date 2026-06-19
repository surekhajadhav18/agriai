import { Router } from 'express';
import { body } from 'express-validator';
import { changePassword, updateMe, withStats } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.get('/me', protect, withStats);
router.put('/me', protect, updateMe);
router.put('/me/password', protect, [body('newPassword').isLength({ min: 8 })], validate, changePassword);

export default router;
