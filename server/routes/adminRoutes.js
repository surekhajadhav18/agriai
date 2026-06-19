import { Router } from 'express';
import { createUser, deleteUser, listUsers, overview, saveSettings, updateUser } from '../controllers/adminController.js';
import { listContacts, updateContact } from '../controllers/contactController.js';
import { deletePrediction, listPredictions } from '../controllers/predictionController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();
router.use(protect, authorize('admin'));

router.get('/overview', overview);
router.get('/users', listUsers);
router.post('/users', createUser);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.get('/predictions', listPredictions);
router.delete('/predictions/:id', deletePrediction);
router.get('/contacts', listContacts);
router.put('/contacts/:id', updateContact);
router.put('/settings', saveSettings);

export default router;
