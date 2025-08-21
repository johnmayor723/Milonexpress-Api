import mongoose from 'mongoose';

const staffSchema = new mongoose.Schema({
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String },
  assignedRoute: { type: String, required: true },
  password: { type: String, required: true },
  active: { type: Boolean, default: true },
  subscriptions: [{
    route: String,
    validUntil: Date,
    active: { type: Boolean, default: true }
  }],
}, { timestamps: true });

export default mongoose.model('Staff', staffSchema);
