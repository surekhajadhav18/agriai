import { Router } from 'express';
import { body } from 'express-validator';
import { forgotPassword, login, logout, me, refresh, register, registerRules, resetPassword } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.post('/register', registerRules, validate, register);
router.post('/login', [body('email').isEmail(), body('password').notEmpty()], validate, login);
router.post('/refresh', refresh);
router.post('/logout', protect, logout);
router.post('/forgot-password', [body('email').isEmail()], validate, forgotPassword);
router.post('/reset-password/:token', [body('password').isLength({ min: 8 })], validate, resetPassword);
router.get('/me', protect, me);

export default router;
