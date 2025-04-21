import useLoading from '@/hooks/useLoading'
import { useRouter } from '@/navigation'
import useOrderDetails from '@/queries/order/useOrderDetails'
import {
    CardNumberElement,
    PaymentElement,
    useElements,
    useStripe,
} from '@stripe/react-stripe-js'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import OrderSummary from '../../cart/OrderSummary'
import { CartData } from '@/redux/cart/cartSlice'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { useTranslations } from 'next-intl'

interface CheckoutFormByNameProps {
    clientSecret: string
}

const CheckoutForm = ({ clientSecret }: CheckoutFormByNameProps) => {
    const stripe = useStripe()
    const [cardholderName, setCardholderName] = useState('')
    const t = useTranslations()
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
        if (!stripe || !elements) return

        const card = elements.getElement(CardNumberElement)
        if (!card) return

        await stripe
            .confirmCardPayment(clientSecret, {
                payment_method: {
                    card,
                    billing_details: {
                        name: cardholderName,
                    },
                },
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
                <InputWithActionButton
                    className=""
                    id="cardholder-name"
                    type="text"
                    value={cardholderName}
                    onChange={(e) => setCardholderName(e.target.value)}
                    placeholder={t('name-full')}
                    required
                    label={t('full-name')}
                />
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
