import User from '../models/User.js';
import Business from '../models/Business.js';

export const topup = async (req, res) => {
  try {
    const { amount, target, role } = req.body; // target: 'self' or accountId (admin usage)
    let id = req.auth.id;
    let model = req.auth.role === 'personal' ? User : Business;
    let accountId = target && target !== 'self' ? target : id;
    const account = await model.findById(accountId);
    if (!account) return res.status(404).json({ message: 'Account not found' });
    account.walletBalance = (account.walletBalance || 0) + Number(amount || 0);
    await account.save();
    res.json({ walletBalance: account.walletBalance });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const balance = async (req, res) => {
  try {
    let model = req.auth.role === 'personal' ? User : Business;
    const account = await model.findById(req.auth.id).select('walletBalance');
    res.json({ walletBalance: account?.walletBalance || 0 });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
