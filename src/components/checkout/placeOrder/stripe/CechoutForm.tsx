import React, { useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { useRouter } from 'next/router';

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return; // Stripe.js has not yet loaded
    }

    setIsLoading(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // Return URL where the user will be redirected after the payment
        return_url: `${window.location.origin}/checkout/payment-result`,
      },
      redirect: 'if_required'
    });

    setIsLoading(false);

    if (error) {
      console.log(error.message);
      router.push('/checkout/payment-failure');
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      router.push('/checkout/payment-success');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      <button type="submit" disabled={!stripe || isLoading}>
        {isLoading ? 'Processing...' : 'Submit'}
      </button>
    </form>
  );
};

export default CheckoutForm;
