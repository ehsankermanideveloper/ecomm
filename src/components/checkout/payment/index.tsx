'use client'
import { cn } from '@/lib/utils'
import { useRouter } from '@/navigation'
import {
    placeOrderAPI,
    TypeOfPlaceOrder,
    useCartActions,
} from '@/queries/cart/useCart'
import { CartData } from '@/redux/cart/cartSlice'
import { useEffect, type FC } from 'react'
import OrderSummary from '../cart/OrderSummary'
import PageTitle from '../pageTitle'
import SelectPayment from './components/selectPayment'
import { useTranslations } from 'next-intl'

interface PaymentPageProps {
    className?: string
    cart: CartData
}

const PaymentPage: FC<PaymentPageProps> = ({ className, cart }) => {
    const t = useTranslations()
    const { push } = useRouter()
    const { getData } = useCartActions()
    const { partialAddInfo } = useCartActions()
    if (cart?.cartItems?.length === 0) push('/cart')

    useEffect(() => {
        console.log({ availablePaymentMethods: cart.availablePaymentMethods })
    }, [cart])

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        await placeOrderAPI().then(async (placeOrderData) => {
            await getData()

            if (placeOrderData.type === TypeOfPlaceOrder.STRIPE)
                push(
                    // @ts-expect-error
                    `/checkout/gateway/${placeOrderData.data.clientSecret}/${placeOrderData?.data?.orderId}`
                )

            if (placeOrderData?.type === TypeOfPlaceOrder.ON_DELIVERY) {
                // @ts-expect-error
                push(`/checkout/paymentStatus/${placeOrderData?.orderCode}`)
            }

            if (placeOrderData?.type === TypeOfPlaceOrder.BANK_TRANSFER) {
                // @ts-expect-error
                push(`/checkout/paymentPending/${placeOrderData?.orderCode}`)
            }
        })
    }

    return (
        <form
            className="flex w-full flex-col justify-between gap-20 lg:flex-row"
            onSubmit={handleSubmit}
        >
            <div className={cn('flex flex-col gap-5', className)}>
                <PageTitle
                    title={t('payment-method')}
                    backUrl="/checkout/address"
                />
                <SelectPayment
                    availablePaymentMethods={cart?.availablePaymentMethods}
                    selectedPaymentMethodId={cart?.paymentMethodId ?? undefined}
                    onSelect={(paymentMethodId) =>
                        partialAddInfo({ paymentMethodId })
                    }
                />
                {/* <AddGiftCard />
                <AddDiscount /> */}
            </div>
            <OrderSummary
                disabledButton={cart?.paymentMethodId === null}
                url="#"
                submit
                className="mx-auto max-w-[26.875rem] lg:sticky lg:top-0"
            />
        </form>
    )
}
export default PaymentPage
