'use client'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import type { FC } from 'react'
import CheckoutForm from './CechoutForm'

interface StripeProps {}

const stripePromise = loadStripe(
    'pk_test_51PqB9VBEJhnAR39jG9KoOWz1AhT8TXiuF1L753s7tF0idYEWniqV3ACjEG40nvKRnd0cWt9yarA19tsgCD6C9yWB00WLKJAszM'
)

const Stripe: FC<StripeProps> = ({}) => {
    const options = {
        layout: {
            type: 'tabs',
            defaultCollapsed: false,
        },
        confirm: {},
        clientSecret:
            'pi_3PrHXbBEJhnAR39j006IAkzp_secret_XLwTakIZXPT4Bc9L8IgsipJCe',
    }
    return (
        <div className="w-full">
            <Elements stripe={stripePromise} options={options}>
                <CheckoutForm />
            </Elements>
        </div>
    )
}
export default Stripe
