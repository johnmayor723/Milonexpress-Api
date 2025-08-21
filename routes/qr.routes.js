import { Router } from 'express';
import { generateQR, validateQR } from '../controllers/qr.controller.js';
import { auth } from '../middlewares/auth.js';

const router = Router();
router.post('/generate', auth, generateQR);
router.post('/validate', validateQR); // attendants can validate without auth (could be secured later)

export default router;
