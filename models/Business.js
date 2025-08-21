import mongoose from 'mongoose';

const businessSchema = new mongoose.Schema({
  type: { type: String, enum: ['business'], default: 'business' },
  companyName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String },
  password: { type: String, required: true },
  walletBalance: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Business', businessSchema);
