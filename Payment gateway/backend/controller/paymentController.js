
import stripe from '../config/stripe.js';
import Order from '../model/Order.js';

const CATALOG = {
  course_basic: {
    name: 'MERN Beginner Course',
    amount: 199900,
    currency: 'inr'
  }
};

// CREATE CHECKOUT SESSION
export const createCheckoutSession = async (req, res) => {
  try {
    const { productId } = req.body;

    const product = CATALOG[productId];

    if (!product) {
      return res.status(400).json({
        message: 'Invalid product'
      });
    }

    const order = await Order.create({
      productName: product.name,
      amount: product.amount,
      currency: product.currency,
      status: 'pending'
    });

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',

      line_items: [
        {
          price_data: {
            currency: product.currency,
            product_data: {
              name: product.name
            },
            unit_amount: product.amount
          },
          quantity: 1
        }
      ],

      success_url:
        `${process.env.CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url: `${process.env.CLIENT_URL}/cancel`,

      metadata: {
        orderId: order._id.toString()
      }
    });

    order.stripeSessionId = session.id;
    await order.save();

    return res.status(200).json({
      url: session.url
    });

  } catch (error) {
    console.error('Checkout creation failed:', error);

    return res.status(500).json({
      message: 'Unable to start checkout'
    });
  }
};


// GET PAYMENT STATUS
export const getPaymentStatus = async (req, res) => {
  try {
    const { session_id } = req.query;

    if (!session_id) {
      return res.status(400).json({
        message: 'Session ID is required'
      });
    }

    const order = await Order.findOne({
      stripeSessionId: session_id
    });

    if (!order) {
      return res.status(404).json({
        message: 'Order not found'
      });
    }

    return res.status(200).json({
      status: order.status,
      productName: order.productName,
      amount: order.amount,
      currency: order.currency
    });

  } catch (error) {
    console.error('Payment status error:', error);

    return res.status(500).json({
      message: 'Unable to check payment status'
    });
  }
};
