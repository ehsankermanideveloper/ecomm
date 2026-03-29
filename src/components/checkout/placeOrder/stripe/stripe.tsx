import useLoading from '@/hooks/useLoading'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { useEffect, type FC } from 'react'
import CheckoutForm from './CacheoutForm'

interface StripeProps {
    clientSecret?: string
    showButton?: boolean
    orderCode?: string
    /** بعد از پرداخت موفق (مثلاً از صفحه تغییر روش پرداخت) صدا زده می‌شود */
    onPaymentSuccess?: () => void
}

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_stripe_pk || '')

const Stripe: FC<StripeProps> = ({
    clientSecret,
    orderCode,
    showButton = true,
    onPaymentSuccess,
}) => {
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
                <CheckoutForm
                    showButton={showButton}
                    orderCode={orderCode}
                    onPaymentSuccess={onPaymentSuccess}
                />
            </Elements>
        )
    return null
}
export default Stripe
