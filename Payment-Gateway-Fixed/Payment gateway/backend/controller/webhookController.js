import stripe from '../config/stripe.js';
import Order from '../model/Order.js';

export const handleStripeWebhook = async (req, res) => {
  const signature = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    console.error('Webhook signature verification failed:', error.message);
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  try {
    const object = event.data.object;

    if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
      if (object.payment_status === 'paid' && object.metadata?.orderId) {
        await Order.findOneAndUpdate(
          { _id: object.metadata.orderId, stripeSessionId: object.id, status: { $ne: 'paid' } },
          { $set: { status: 'paid', stripePaymentIntentId: object.payment_intent || undefined } }
        );
      }
    } else if (event.type === 'checkout.session.async_payment_failed') {
      if (object.metadata?.orderId) {
        await Order.findOneAndUpdate(
          { _id: object.metadata.orderId, stripeSessionId: object.id, status: { $ne: 'paid' } },
          { $set: { status: 'payment_failed' } }
        );
      }
    } else if (event.type === 'checkout.session.expired') {
      if (object.metadata?.orderId) {
        await Order.findOneAndUpdate(
          { _id: object.metadata.orderId, stripeSessionId: object.id, status: 'pending' },
          { $set: { status: 'expired' } }
        );
      }
    } else if (event.type === 'payment_intent.payment_failed') {
      // Stripe can emit this for a failed attempt even if the customer retries.
      // A later successful Checkout event is allowed to move the order to paid.
      const orderId = object.metadata?.orderId;
      if (orderId) {
        await Order.findOneAndUpdate(
          { _id: orderId, status: { $nin: ['paid', 'expired'] } },
          { $set: { status: 'payment_failed' } }
        );
      }
    }

    return res.json({ received: true });
  } catch (error) {
    console.error('Webhook processing failed:', error);
    return res.status(500).json({ success: false, message: 'Webhook processing failed' });
  }
};
