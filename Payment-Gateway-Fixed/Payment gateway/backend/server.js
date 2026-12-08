import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import paymentRoutes from './routes/paymentRoutes.js';
import { handleStripeWebhook } from './controller/webhookController.js';

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL,
  methods: ['GET', 'POST'],
  credentials: true
}));

// Stripe signature verification requires the untouched raw request body.
app.post('/api/webhooks/stripe', express.raw({ type: 'application/json' }), handleStripeWebhook);
app.use(express.json());
app.use('/api/payments', paymentRoutes);
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5000;
if (!process.env.MONGO_URI) throw new Error('MONGO_URI is missing');
if (!process.env.CLIENT_URL) throw new Error('CLIENT_URL is missing');

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`API running on port ${PORT}`)))
  .catch((error) => {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  });
