import { Router } from 'express';
import { myTrips, myWallet } from '../controllers/user.controller.js';
import { auth, requireRole } from '../middlewares/auth.js';

const router = Router();
router.get('/trips', auth, requireRole('personal'), myTrips);
router.get('/wallet', auth, requireRole('personal'), myWallet);

export default router;
