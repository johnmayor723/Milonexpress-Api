import { Router } from 'express';
import { topup, balance } from '../controllers/wallet.controller.js';
import { auth } from '../middlewares/auth.js';

const router = Router();
router.post('/topup', auth, topup);
router.get('/balance', auth, balance);

export default router;
