import stripe from '../config/stripe.js';
import Order from '../model/Order.js';

// Product prices are controlled by the server, never by the browser.
const CATALOG = {
  course_basic: {
    name: 'MERN Beginner Course',
    amount: 199900,
    currency: 'inr'
  }
};

export const createCheckoutSession = async (req, res) => {
  let order;
  try {
    const { productId } = req.body ?? {};
    const product = CATALOG[productId];

    if (!product) {
      return res.status(400).json({ success: false, message: 'Invalid product' });
    }

    order = await Order.create({
      productName: product.name,
      amount: product.amount,
      currency: product.currency,
      status: 'pending'
    });

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{
        price_data: {
          currency: product.currency,
          product_data: { name: product.name },
          unit_amount: product.amount
        },
        quantity: 1
      }],
      success_url: `${process.env.CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/cancel?session_id={CHECKOUT_SESSION_ID}`,
      metadata: { orderId: order._id.toString() },
      payment_intent_data: {
        metadata: { orderId: order._id.toString() }
      }
    });

    order.stripeSessionId = session.id;
    await order.save();

    return res.status(200).json({ success: true, url: session.url });
  } catch (error) {
    console.error('Checkout creation failed:', error);
    if (order?._id) {
      await Order.findByIdAndUpdate(order._id, { status: 'payment_failed' }).catch(() => {});
    }
    return res.status(500).json({ success: false, message: 'Unable to start checkout' });
  }
};

export const getPaymentStatus = async (req, res) => {
  try {
    const sessionId = req.query.session_id;
    if (!sessionId || typeof sessionId !== 'string') {
      return res.status(400).json({ success: false, message: 'Session ID is required' });
    }

    const order = await Order.findOne({ stripeSessionId: sessionId });
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Verify directly with Stripe as well as using the webhook-updated database state.
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status === 'paid' && order.status !== 'paid') {
      order.status = 'paid';
      order.stripePaymentIntentId = session.payment_intent || undefined;
      await order.save();
    } else if (session.status === 'expired' && order.status === 'pending') {
      order.status = 'expired';
      await order.save();
    }

    return res.status(200).json({
      success: true,
      status: order.status,
      productName: order.productName,
      amount: order.amount,
      currency: order.currency
    });
  } catch (error) {
    console.error('Payment status error:', error);
    return res.status(500).json({ success: false, message: 'Unable to verify payment status' });
  }
};
