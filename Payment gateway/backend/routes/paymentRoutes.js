
import express from 'express';

import {
  createCheckoutSession,
  getPaymentStatus
} from '../controller/paymentController.js';

const router = express.Router();

router.post('/create-checkout-session', createCheckoutSession);

router.get('/status', getPaymentStatus);

export default router;
