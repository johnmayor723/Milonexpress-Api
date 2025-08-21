import { Router } from 'express';
import { addStaff, listStaff, staffTrips } from '../controllers/business.controller.js';
import { auth, requireRole } from '../middlewares/auth.js';

const router = Router();
router.post('/staff', auth, requireRole('business'), addStaff);
router.get('/staff', auth, requireRole('business'), listStaff);
router.get('/staff/:id/trips', auth, requireRole('business'), staffTrips);

export default router;
