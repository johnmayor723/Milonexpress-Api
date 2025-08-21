import Staff from '../models/Staff.js';
import Business from '../models/Business.js';
import Trip from '../models/Trip.js';
import { hashPassword } from '../utils/hash.js';

export const addStaff = async (req, res) => {
  try {
    const businessId = req.auth.id;
    const { name, email, phone, assignedRoute, password } = req.body;
    if (!name || !email || !assignedRoute || !password) return res.status(400).json({ message: 'Missing fields' });
    const exists = await Staff.findOne({ email });
    if (exists) return res.status(409).json({ message: 'Email already in use' });
    const hashed = await hashPassword(password);
    const staff = await Staff.create({ businessId, name, email, phone, assignedRoute, password: hashed });
    res.status(201).json(staff);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const listStaff = async (req, res) => {
  try {
    const businessId = req.auth.id;
    const staff = await Staff.find({ businessId }).sort({ createdAt: -1 });
    res.json(staff);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const staffTrips = async (req, res) => {
  try {
    const businessId = req.auth.id;
    const { id } = req.params;
    const trips = await Trip.find({ businessId, userType: 'staff', userId: id }).sort({ createdAt: -1 });
    res.json(trips);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
