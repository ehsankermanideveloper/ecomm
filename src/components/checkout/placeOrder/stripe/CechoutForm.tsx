'use client'
import { useRouter } from '@/navigation'
import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js'
import { useState } from 'react'
import OrderSummary from '../../cart/OrderSummary'

const CheckoutForm = () => {
    const stripe = useStripe()
    const elements = useElements()
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()

        if (!stripe || !elements) {
            return  'Stripe.js has not yet loaded'
        }

        setIsLoading(true)

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                // Return URL where the user will be redirected after the payment
                return_url: `${window.location.origin}/checkout/payment-result`,
            },
            redirect: 'if_required',
        })

        setIsLoading(false)

        if (error) {
            console.log(error.message)
            router.push('/checkout/payment-failure')
        } else if (paymentIntent && paymentIntent.status === 'succeeded') {
            router.push('/checkout/payment-success')
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mt-5 flex w-full flex-col justify-between gap-20 lg:flex-row"
        >
            <div className="w-full">
                <PaymentElement />
            </div>
            <OrderSummary
                url="#"
                submit
                className="mx-auto max-w-[500px] lg:sticky"
            />
        </form>
    )
}

export default CheckoutForm
