import { Router } from 'express';
import { registerPersonal, registerBusiness, login } from '../controllers/auth.controller.js';

const router = Router();
router.post('/register/personal', registerPersonal);
router.post('/register/business', registerBusiness);
router.post('/login', login);

export default router;
