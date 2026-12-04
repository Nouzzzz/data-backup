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

app.post(
 '/api/webhooks/stripe',
 express.raw({ type: 'application/json' }),
 handleStripeWebhook
);
app.use(express.json());
app.use('/api/payments', paymentRoutes);
app.get('/api/health', (req, res) => {
 res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
 .then(() => {
 app.listen(PORT, () =>
 console.log(`API running on port ${PORT}`)
 );
 })
 .catch((err) => {
 console.error('MongoDB connection failed:', err);
 process.exit(1);
 });