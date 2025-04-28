import useLoading from '@/hooks/useLoading'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { useEffect, type FC } from 'react'
import CheckoutForm from './CacheoutForm'

interface StripeProps {
    clientSecret?: string
    showButton?: boolean
}

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_stripe_pk || '')

const Stripe: FC<StripeProps> = ({ clientSecret, showButton = true }) => {
    const { setLoading } = useLoading()
    useEffect(() => {
        setLoading(false)
    }, [])
    const options = {
        clientSecret,
    }

    if (clientSecret)
        return (
            <Elements stripe={stripePromise} options={options}>
                <CheckoutForm showButton={showButton} />
            </Elements>
        )
    return null
}
export default Stripe
