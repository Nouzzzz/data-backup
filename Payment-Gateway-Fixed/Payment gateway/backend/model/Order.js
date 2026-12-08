import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  amount: { type: Number, required: true }, // smallest currency unit (paise for INR)
  currency: { type: String, required: true, lowercase: true },
  status: {
    type: String,
    enum: ['pending', 'paid', 'payment_failed', 'expired'],
    default: 'pending'
  },
  stripeSessionId: { type: String, unique: true, sparse: true },
  stripePaymentIntentId: { type: String }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
