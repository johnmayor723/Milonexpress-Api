import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema({
  userType: { type: String, enum: ['personal', 'staff'], required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business' },
  route: { type: String, required: true },
  busId: { type: String },
  status: { type: String, enum: ['accepted', 'rejected'], required: true },
  reason: { type: String },
  scannedAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model('Trip', tripSchema);
