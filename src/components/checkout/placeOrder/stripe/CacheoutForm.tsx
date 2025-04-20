import useLoading from '@/hooks/useLoading'
import { useRouter } from '@/navigation'
import useOrderDetails from '@/queries/order/useOrderDetails'
import {
    PaymentElement,
    useElements,
    useStripe,
} from '@stripe/react-stripe-js'
import { useParams } from 'next/navigation'
import { useEffect } from 'react'
import OrderSummary from '../../cart/OrderSummary'
import { CartData } from '@/redux/cart/cartSlice'

const CheckoutForm = () => {
    const stripe = useStripe()
    const elements = useElements()
    const router = useRouter()
    const { slug } = useParams()
    const orderCode = slug?.[1]

    const { result, loading } = useOrderDetails(orderCode)

    const { setLoading } = useLoading()
    useEffect(() => {
        setLoading(false)
    }, [])

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setLoading(true)

        if (!stripe || !elements) {
            return 'Stripe.js has not yet loaded'
        }

        await stripe
            .confirmPayment({
                elements,
                confirmParams: {
                    return_url: `${window.location.origin}/checkout/payment-result`,
                },
                redirect: 'if_required',
            })
            .then(({ error, paymentIntent }) => {
                setLoading(false)

                if (paymentIntent?.status === 'succeeded') {
                    // @ts-expect-error
                    router.push(`/checkout/paymentStatus/${orderCode}`)
                }
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mt-5 flex w-full flex-col justify-between gap-20 lg:flex-row"
        >
            <div dir="ltr" className="w-full">
                {/* <AddressElement options={{ mode: 'billing' ,fields:{phone:'never'}}} /> */}
                {/* <CardElement/> */}
                <PaymentElement
                    options={{
                        layout: { type: 'accordion' },
                        fields: {
                            billingDetails: {
                                address: 'auto',
                                email: 'auto',
                                name: 'auto',
                                phone: 'auto',
                            },
                        },
                    }}
                />
            </div>
            <OrderSummary
                isLoading={loading}
                summary={result?.cart?.invoice}
                url="#"
                submit
                className="mx-auto max-w-[31.25rem] lg:sticky"
            />
        </form>
    )
}

export default CheckoutForm
