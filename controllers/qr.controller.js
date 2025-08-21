import QRCode from 'qrcode';
import { signQRToken, verifyQRToken } from '../utils/jwt.js';
import User from '../models/User.js';
import Staff from '../models/Staff.js';
import Business from '../models/Business.js';
import Trip from '../models/Trip.js';

/**
 * Generates a QR code PNG data URL containing a signed token
 * Token contains: { sub: accountId, role: 'personal'|'staff', ts: Date.now() }
 */
export const generateQR = async (req, res) => {
  try {
    const role = req.auth.role === 'business' ? 'staff' : req.auth.role; // business owners won't ride; allow personal & staff
    if (!['personal', 'staff'].includes(role)) {
      return res.status(403).json({ message: 'Only personal or staff can generate QR' });
    }
    const token = signQRToken({ sub: req.auth.id, role });
    const qrData = await QRCode.toDataURL(token);
    res.json({ token, qrData });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

/**
 * Validate a scanned QR token from bus attendant
 * Required body: { qrToken, route, busId }
 */
export const validateQR = async (req, res) => {
  try {
    const { qrToken, route, busId } = req.body;
    if (!qrToken || !route) return res.status(400).json({ message: 'Missing qrToken or route' });
    let decoded;
    try {
      decoded = verifyQRToken(qrToken); // throws if invalid/expired
    } catch (err) {
      return res.status(401).json({ accepted: false, reason: 'Invalid or expired QR' });
    }
    const { sub, role } = decoded;
    let eligible = false;
    let reason = '';
    let businessId = null;

    if (role === 'personal') {
      const user = await User.findById(sub);
      if (!user) { reason = 'User !found'; }
      else {
        const activeSub = (user.subscriptions || []).find(s => s.active && s.route === route && new Date(s.validUntil) >= new Date());
        if (activeSub) eligible = true;
        else reason = 'No valid subscription for route';
      }
    } else if (role === 'staff') {
      const staff = await Staff.findById(sub);
      if (!staff || !staff.active) { reason = 'Staff !found or inactive'; }
      else {
        businessId = staff.businessId;
        const routeMatch = staff.assignedRoute === route;
        const activeSub = (staff.subscriptions || []).find(s => s.active && s.route === route && new Date(s.validUntil) >= new Date());
        if (routeMatch && activeSub) {
          eligible = true;
        } else if (!routeMatch) {
          eligible = false;
          reason = 'Wrong route';
        } else {
          eligible = false;
          reason = 'No valid subscription';
        }
      }
    }

    const status = eligible ? 'accepted' : 'rejected';
    await Trip.create({
      userType: role,
      userId: sub,
      businessId,
      route,
      busId,
      status,
      reason: eligible ? undefined : reason,
    });

    return res.json({ accepted: eligible, reason: eligible ? undefined : reason });
  } catch (e) {
    res.status(500).json({ accepted: false, reason: e.message });
  }
};
