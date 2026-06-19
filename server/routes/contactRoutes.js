import { Router } from 'express';
import { body } from 'express-validator';
import { createContact, listContacts, updateContact } from '../controllers/contactController.js';
import { authorize, protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.post('/', [body('name').notEmpty(), body('email').isEmail(), body('phone').notEmpty(), body('message').notEmpty()], validate, createContact);
router.get('/', protect, authorize('admin'), listContacts);
router.put('/:id', protect, authorize('admin'), updateContact);

export default router;
