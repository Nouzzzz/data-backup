import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const startPayment = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_URL}/api/payments/create-checkout-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: 'course_basic' })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Payment could not be started.');
      if (!data.url) throw new Error('Stripe checkout URL was not returned.');
      window.location.assign(data.url);
    } catch (error) {
      setError(error.message || 'Payment could not be started.');
      setLoading(false);
    }
  };

  return (
    <main className="home">
      <section className="home__card">
        <p className="home__eyebrow">ONLINE COURSE</p>
        <h1>MERN Beginner Course</h1>
        <p>Learn the fundamentals of building full-stack applications with MongoDB, Express, React and Node.js.</p>
        <p className="home__price">₹1,999</p>
        <button type="button" onClick={startPayment} disabled={loading}>
          {loading ? 'Redirecting to secure checkout…' : 'Pay securely with Stripe'}
        </button>
        {error && <p className="home__error" role="alert">{error}</p>}
      </section>
    </main>
  );
}
