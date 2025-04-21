import useLoading from '@/hooks/useLoading'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { useEffect, type FC } from 'react'
import CheckoutForm from './CacheoutForm'

interface StripeProps {
    clientSecret: string
}

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_stripe_pk || '')

const Stripe: FC<StripeProps> = ({ clientSecret }) => {
    const { setLoading } = useLoading()
    useEffect(() => {
        setLoading(false)
    }, [])
    const options = {
        fields: {
            name: 'never',
            email: 'never',
            phone: 'never',
            address: 'never',
        },
        layout: {
            type: 'accordion',
            defaultCollapsed: false,
        },
        confirm: {},
        clientSecret,
    }
    return (
        <Elements stripe={stripePromise} options={options}>
            <CheckoutForm clientSecret={clientSecret} />
        </Elements>
    )
}
export default Stripe
