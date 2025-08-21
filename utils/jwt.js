import jwt from 'jsonwebtoken';

export const signAuthToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
};

export const signQRToken = (payload) => {
  return jwt.sign(payload, process.env.QR_SECRET, { expiresIn: '15m' });
};

export const verifyQRToken = (token) => {
  return jwt.verify(token, process.env.QR_SECRET);
};
