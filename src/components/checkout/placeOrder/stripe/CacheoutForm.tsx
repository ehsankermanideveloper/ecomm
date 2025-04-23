import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import useLoading from '@/hooks/useLoading'
import { cn } from '@/lib/utils'
import { useRouter } from '@/navigation'
import { useCartActions } from '@/queries/cart/useCart'
import useOrderDetails from '@/queries/order/useOrderDetails'
import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import OrderSummary from '../../cart/OrderSummary'
import { Button } from '@/components/ui/button'

interface CheckoutFormByNameProps {
    showOrderSummery?: boolean
}

const CheckoutForm = ({ showOrderSummery }: CheckoutFormByNameProps) => {
    const { placeOrder, refetch } = useCartActions()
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

    const handleSubmitPayment = async (
        event?: React.FormEvent<HTMLFormElement>
    ) => {
        if (event) event.preventDefault()

        if (!orderCode && event) return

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
                    return_url: `${window.location.origin}/checkout/paymentStatus/${placeOrder?.data?.orderCode ?? orderCode}`,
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
                // if (error) {
                //     setMessage(`❌ ${t('payment-error')} ${error.message}`)
                // } else if (paymentIntent?.status === 'succeeded') {
                // @ts-expect-error
                router.push(`/checkout/paymentStatus/${placeOrder?.data?.orderCode ?? orderCode}`
                )
                // }
            })
            .finally(() => {
                refetch()
                setLoading(false)
            })
    }
    useEffect(() => {
        if (placeOrder?.data?.success === true) handleSubmitPayment()
        else if (placeOrder?.data?.snackbar?.message)
            setMessage(placeOrder?.data?.snackbar?.message)
        else if(placeOrder?.data?.success === false) setMessage(`❌ ${t('payment-error')}`)
            else setMessage('')
    }, [placeOrder])

    return (
        <form className="mt-5 flex w-full flex-col justify-between gap-20 lg:flex-row">
            <div className="flex w-full flex-col items-center justify-center gap-5">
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
                    <Button
                        id="stripeSubmitButton"
                        className="hidden"
                        type="button"
                        onClick={() => placeOrder.mutate()}
                    >
                        payment
                    </Button>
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
