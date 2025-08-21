import { Router } from 'express';
import Trip from '../models/Trip.js';
import { auth } from '../middlewares/auth.js';

const router = Router();
// Admin/business could filter trips; here we return own trips if personal/staff; business can pass ?staffId=
router.get('/', auth, async (req, res) => {
  try {
    const { role, id } = req.auth;
    let filter = {};
    if (role === 'personal') filter = { userType: 'personal', userId: id };
    else if (role === 'staff') filter = { userType: 'staff', userId: id };
    else if (role === 'business') filter = { businessId: id };
    const trips = await Trip.find(filter).sort({ createdAt: -1 });
    res.json(trips);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
