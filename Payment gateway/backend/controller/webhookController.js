
import stripe from '../config/stripe.js';
import Order from '../model/Order.js';

export const handleStripeWebhook = async (req, res) => {
  const signature = req.headers['stripe-signature'];

  let event;

  // Verify Stripe webhook signature
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    const session = event.data.object;

    if (
      event.type === 'checkout.session.completed' ||
      event.type === 'checkout.session.async_payment_succeeded'
    ) {
      if (session.payment_status === 'paid') {
        const orderId = session.metadata?.orderId;

        if (orderId) {
          await Order.findOneAndUpdate(
            {
              _id: orderId,
              stripeSessionId: session.id,
              status: 'pending'
            },
            {
              $set: {
                status: 'paid',
                stripePaymentIntentId:
                  session.payment_intent || null
              }
            }
          );
        }
      }
    }

    if (event.type === 'checkout.session.async_payment_failed') {
      const orderId = session.metadata?.orderId;

      if (orderId) {
        await Order.findOneAndUpdate(
          {
            _id: orderId,
            stripeSessionId: session.id,
            status: 'pending'
          },
          {
            $set: {
              status: 'payment_failed'
            }
          }
        );
      }
    }

    return res.json({ received: true });

  } catch (err) {
    console.error('Webhook processing failed:', err);

    return res.status(500).json({
      message: 'Webhook processing failed'
    });
  }
};
