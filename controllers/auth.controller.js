import User from '../models/User.js';
import Business from '../models/Business.js';
import Staff from '../models/Staff.js';
import { hashPassword, comparePassword } from '../utils/hash.js';
import { signAuthToken } from '../utils/jwt.js';

export const registerPersonal = async (req, res) => {
  try {
    const { name, email, phone, address, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: 'Email already in use' });
    const hashed = await hashPassword(password);
    const user = await User.create({ name, email, phone, address, password: hashed });
    const token = signAuthToken({ id: user._id, role: 'personal' });
    res.status(201).json({ token, user });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const registerBusiness = async (req, res) => {
  try {
    const { companyName, email, phone, password } = req.body;
    if (!companyName || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const exists = await Business.findOne({ email });
    if (exists) return res.status(409).json({ message: 'Email already in use' });
    const hashed = await hashPassword(password);
    const biz = await Business.create({ companyName, email, phone, password: hashed });
    const token = signAuthToken({ id: biz._id, role: 'business' });
    res.status(201).json({ token, business: biz });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, as } = req.body; // as: 'personal' | 'business' | 'staff'
    if (!email || !password || !as) return res.status(400).json({ message: 'Missing fields' });
    let model = as === 'personal' ? User : as === 'business' ? Business : Staff;
    const account = await model.findOne({ email });
    if (!account) return res.status(404).json({ message: 'Account not found' });
    const ok = await comparePassword(password, account.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = signAuthToken({ id: account._id, role: as });
    res.json({ token, account });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
