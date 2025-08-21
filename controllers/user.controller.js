import User from '../models/User.js';
import Trip from '../models/Trip.js';

export const myTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ userType: 'personal', userId: req.auth.id }).sort({ createdAt: -1 });
    res.json(trips);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const myWallet = async (req, res) => {
  try {
    const user = await User.findById(req.auth.id).select('walletBalance');
    res.json({ walletBalance: user?.walletBalance || 0 });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
