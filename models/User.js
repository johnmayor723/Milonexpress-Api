import mongoose from 'mongoose';

const personalSchema = new mongoose.Schema({
  type: { type: String, enum: ['personal'], default: 'personal' },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true },
  address: { type: String },
  password: { type: String, required: true },
  walletBalance: { type: Number, default: 0 },
  subscriptions: [{
    route: String,
    validUntil: Date,
    active: { type: Boolean, default: true }
  }],
}, { timestamps: true });

export default mongoose.model('User', personalSchema);
