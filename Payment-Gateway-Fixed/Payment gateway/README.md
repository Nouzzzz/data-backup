# Stripe Payment Gateway (MERN)

## Setup

1. Install Node.js (LTS) and MongoDB, or create a MongoDB Atlas database.
2. In `backend`, run `npm install`, copy `.env.example` to `.env`, and fill in your MongoDB URI and Stripe test secret key.
3. In `frontend`, run `npm install`, copy `.env.example` to `.env` if your API is not at `http://localhost:5000`.
4. Start the backend with `npm run dev` from `backend`.
5. Start the frontend with `npm run dev` from `frontend`.

## Stripe webhook (required for reliable status updates)

For local testing, install Stripe CLI, then run:

```bash
stripe listen --forward-to localhost:5000/api/webhooks/stripe
```

Copy the `whsec_...` value printed by Stripe CLI into `STRIPE_WEBHOOK_SECRET` in `backend/.env`, then restart the backend. In the Stripe Dashboard for deployment, add endpoint `/api/webhooks/stripe` and subscribe to:

- `checkout.session.completed`
- `checkout.session.async_payment_succeeded`
- `checkout.session.async_payment_failed`
- `checkout.session.expired`
- `payment_intent.payment_failed`

Use Stripe test keys while testing. Never expose `STRIPE_SECRET_KEY` or `STRIPE_WEBHOOK_SECRET` in the React frontend or commit `.env` files.

## Payment behavior

- The browser never decides whether an order is paid.
- The success page asks the backend to verify the Checkout Session with Stripe.
- The webhook updates the MongoDB order and handles successful, failed and expired payment events.
- A failed payment attempt may be retried in Stripe Checkout; a later confirmed success changes the order to `paid`.
- Returning from the cancel URL is not treated as a successful or failed card payment by itself.

The sample product is `MERN Beginner Course`, priced at INR 1,999 (199,900 paise) on the server.
