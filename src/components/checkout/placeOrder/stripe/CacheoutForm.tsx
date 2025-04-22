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
import { cn } from '@/lib/utils'

interface CheckoutFormByNameProps {
    showOrderSummery?: boolean
}

const CheckoutForm = ({ showOrderSummery }: CheckoutFormByNameProps) => {
    const stripe = useStripe()
    const [cardholderName, setCardholderName] = useState('')
    const [cardholderNameError, setCardholderNameError] = useState<
        string | undefined
    >(undefined)

    const [message, setMessage] = useState('')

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
        if (!stripe || !elements) return
        if (cardholderName.length < 2) {
            setCardholderNameError('This Field Required')
            return
        }
        setLoading(true)
        await stripe
            .confirmPayment({
                elements,
                confirmParams: {
                    return_url: `${window.location.origin}/checkout/paymentStatus/${orderCode}`,
                    payment_method_data: {
                        billing_details: {
                            name: cardholderName,
                        },
                    },
                },
                redirect: 'if_required',
            })
            .then(({ error, paymentIntent }) => {
                setLoading(false)
                if (error) {
                    setMessage(`❌ ${t('payment-error')} ${error.message}`)
                } else if (paymentIntent?.status === 'succeeded') {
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
            <div className="flex w-full flex-col gap-5 items-center justify-center">
                <div className="col-span-12 text-sm text-error-600">
                    {message}
                </div>
                <div
                    dir="ltr"
                    className={cn(
                        'm-auto my-auto w-full',
                        showOrderSummery ? 'max-w-96' : 'max-w-full'
                    )}
                >
                    <PaymentElement
                        options={{
                            wallets: {
                                applePay: 'never',
                                googlePay: 'never',
                                //@ts-ignore
                                link: 'never',
                            },
                            layout: { type: 'tabs' },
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
                    <InputWithActionButton
                        error={cardholderNameError}
                        className="my-6 border-grayscale-300"
                        id="cardholder-name"
                        type="text"
                        value={cardholderName}
                        onChange={(e) => {
                            setCardholderNameError(undefined)
                            setCardholderName(e.target.value)
                        }}
                        placeholder={`Card Holder's Name`}
                        required
                        label={`Card Holder's Name`}
                    />
                </div>
            </div>

            {showOrderSummery && (
                <OrderSummary
                    isLoading={loading}
                    summary={result?.cart?.invoice}
                    url="#"
                    submit
                    className="mx-auto max-w-[31.25rem] lg:sticky"
                />
            )}
        </form>
    )
}

export default CheckoutForm
