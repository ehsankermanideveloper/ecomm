import type { FC } from 'react'
import React from 'react'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import CheckoutFormByName from './CheckoutFormByName'

interface StripeByNameProps {
        clientSecret: string
}

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_stripe_pk || '')

const StripeByName: FC<StripeByNameProps> = ({clientSecret}) => {
    return (
        <Elements stripe={stripePromise}>
            <CheckoutFormByName clientSecret={clientSecret} />
        </Elements>
    )
}
export default StripeByName
