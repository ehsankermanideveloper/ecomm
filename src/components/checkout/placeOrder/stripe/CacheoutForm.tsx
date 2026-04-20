import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import useLoading from '@/hooks/useLoading'
import { cn } from '@/lib/utils'

import { useCartActions } from '@/queries/cart/useCart'
import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js'
import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'

interface CheckoutFormByNameProps {
    showButton?: boolean
    orderCode?: string
    /** وقتی پرداخت با موفقیت انجام شد صدا زده می‌شود (مثلاً برای ریدایرکت به paymentMethodConfirmed)؛ در این حالت redirect داخلی انجام نمی‌شود */
    onPaymentSuccess?: () => void
}

const CheckoutForm = ({
    showButton,
    orderCode,
    onPaymentSuccess,
}: CheckoutFormByNameProps) => {
    const { placeOrder, refetch, getData } = useCartActions()
    const renderCount = useRef(0)

    const stripe = useStripe()
    const [cardholderName, setCardholderName] = useState('')
    const [cardholderNameError, setCardholderNameError] = useState<
        string | undefined
    >(undefined)

    const [message, setMessage] = useState('')

    const t = useTranslations()
    const elements = useElements()
    const router = useRouter()
    const { locale } = useParams()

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

        try {
            const { error } = await stripe.confirmPayment({
                elements,
                confirmParams: {
                    payment_method_data: {
                        billing_details: {
                            name: cardholderName,
                        },
                    },
                },
                redirect: 'if_required',
            })
            if (!error && onPaymentSuccess) {
                onPaymentSuccess()
            } else if (!error && !onPaymentSuccess) {
                router.push(
                    `/${locale}/checkout/paymentStatus/${placeOrder?.data?.orderCode ?? orderCode}`
                )
            }
        } finally {
            refetch()
            setLoading(false)
        }
    }

    const placeOrderCart = async () => {
        await elements
            ?.submit()
            .then((data) => {
                if (data?.error) return
                if (cardholderName.length < 2) {
                    setCardholderNameError('This Field Required')
                    return
                } else {
                    placeOrder.mutate()
                }
            })
            .catch((err) => {
                console.log(err)
            })
    }

    useEffect(() => {
        if (placeOrder?.data?.success === true) {
            setMessage('')
            handleSubmitPayment()
        } else if (
            renderCount.current < 5 &&
            placeOrder?.data?.snackbar?.message
        ) {
            renderCount.current += 1
            setMessage('')
            placeOrder.mutate()
        } else if (
            renderCount.current >= 5 &&
            placeOrder?.data?.snackbar?.message
        )
            setMessage(placeOrder?.data?.snackbar?.message)
        else if (placeOrder?.data?.success === false)
            setMessage(`❌ ${t('payment-error')}`)
        else setMessage('')
    }, [placeOrder.data?.success])

    return (
        <form className="mt-5 flex w-full flex-col justify-between gap-20 lg:flex-row">
            <div className="flex w-full flex-col items-center justify-center gap-5">
                <div className="col-span-12 text-sm text-error-600">
                    {message}
                </div>
                <div
                    dir="ltr"
                    className={cn('m-auto my-auto w-full', 'max-w-full')}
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
                        onClick={placeOrderCart}
                    >
                        payment
                    </Button>
                    {showButton && (
                        <Button
                            type="button"
                            className="w-full"
                            onClick={(e) => {
                                e.preventDefault()
                                handleSubmitPayment()
                            }}
                        >
                            {t('pay')}
                        </Button>
                    )}
                </div>
            </div>
        </form>
    )
}

export default CheckoutForm
