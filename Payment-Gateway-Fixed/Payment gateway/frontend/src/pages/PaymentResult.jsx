import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function PaymentResult({ cancelled = false }) {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [payment, setPayment] = useState({ status: 'checking', message: '' });

  useEffect(() => {
    if (!sessionId) {
      setPayment({ status: 'unknown', message: 'A payment session could not be found.' });
      return undefined;
    }

    let active = true;
    let timer;
    let attempts = 0;

    const checkStatus = async () => {
      try {
        const response = await fetch(`${API_URL}/api/payments/status?session_id=${encodeURIComponent(sessionId)}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Could not verify payment.');
        if (!active) return;

        if (data.status === 'paid') {
          setPayment({ status: 'paid', data });
        } else if (data.status === 'payment_failed') {
          setPayment({ status: 'payment_failed', data });
        } else if (data.status === 'expired') {
          setPayment({ status: 'expired', data });
        } else if (cancelled) {
          setPayment({ status: 'cancelled', data });
        } else if (attempts < 8) {
          setPayment({ status: 'checking', data });
          attempts += 1;
          timer = window.setTimeout(checkStatus, 1500);
        } else {
          setPayment({ status: 'pending', data });
        }
      } catch (error) {
        if (active) setPayment({ status: 'error', message: error.message });
      }
    };

    checkStatus();
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [sessionId, cancelled]);

  const status = payment.status;
  const heading = status === 'paid' ? 'Payment successful!' :
    status === 'payment_failed' ? 'Payment failed' :
    status === 'expired' ? 'Checkout expired' :
    status === 'cancelled' ? 'Checkout cancelled' :
    status === 'pending' ? 'Payment is still processing' :
    status === 'error' || status === 'unknown' ? 'Unable to verify payment' : 'Verifying your payment…';

  const description = status === 'paid' ? 'Your payment has been confirmed by Stripe. Your order is complete.' :
    status === 'payment_failed' ? 'Stripe reported that the payment failed. No successful payment has been recorded.' :
    status === 'expired' ? 'This checkout session expired before payment was completed.' :
    status === 'cancelled' ? 'You left checkout before a payment was completed. No successful payment is recorded.' :
    status === 'pending' ? 'The payment has not been confirmed yet. Please refresh this page in a moment.' :
    payment.message || 'Please wait while we check the payment with the server.';

  return (
    <main className="payment-result">
      <div className="payment-result__card" role="status" aria-live="polite">
        <div className={`payment-result__icon payment-result__icon--${status}`} aria-hidden="true">
          {status === 'paid' ? '✓' : status === 'payment_failed' || status === 'error' ? '×' : status === 'checking' ? '…' : '!' }
        </div>
        <h1>{heading}</h1>
        <p>{description}</p>
        {payment.data?.productName && <p><strong>{payment.data.productName}</strong></p>}
        {payment.data?.amount != null && (
          <p>Amount: <strong>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: (payment.data.currency || 'inr').toUpperCase() }).format(payment.data.amount / 100)}</strong></p>
        )}
        {status === 'checking' && <div className="payment-result__loader" aria-label="Loading" />}
        <div className="payment-result__actions">
          <Link to="/">Back to home</Link>
          {(status === 'payment_failed' || status === 'cancelled' || status === 'expired') && <Link to="/">Try again</Link>}
        </div>
      </div>
    </main>
  );
}
