import React from 'react'
import { useState } from 'react';


const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Home = () => {

     const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const startPayment = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(
        `${API_URL}/api/payments/create-checkout-session`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ productId: 'course_basic' })
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      if (!data.url) throw new Error('Checkout URL missing');
      window.location.assign(data.url);
    } catch (err) {
      setError(err.message || 'Payment could not be started');
      setLoading(false);
    }
  };

  return (
    <div className='p-5 flex flex-col' >
      <h1>MERN Beginner Course</h1>
      <p>Price: $1,500</p>
      <button className='flex'  onClick={startPayment} disabled={loading}>
        {loading ? 'Redirecting…' : 'Pay with Stripe'}
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  )
}

export default Home
