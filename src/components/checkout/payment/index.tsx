'use client'
import { cn } from '@/lib/utils'
import type { FC } from 'react'
import PageTitle from '../pageTitle'
import SelectPayment from './components/selectPayment'
import AddGiftCard from './components/addGiftCard'
import AddDiscount from './components/addDiscount'
import { redirect, useRouter } from '@/navigation'
import { useSelector } from 'react-redux'
import { selectCart } from '@/redux/cart/cartSlice'
import {
    placeOrderAPI,
    TypeOfPlaceOrder,
    useCartActions,
} from '@/queries/cart/useCart'
import OrderSummary from '../cart/OrderSummary'

interface PaymentPageProps {
    className?: string
}

const PaymentPage: FC<PaymentPageProps> = ({ className }) => {
    const { push } = useRouter()
    const { getData } = useCartActions()
    const cartData = useSelector(selectCart)
    const cart = cartData?.cart
    const { partialAddInfo } = useCartActions()
    if (cart?.cartItems?.length === 0) push('/cart')

    const handleSubmit = async (e) => {
        e.preventDefault()

        await placeOrderAPI().then(async (placeOrderData) => {
            await getData()
            if (placeOrderData.type === TypeOfPlaceOrder.STRIPE)
                await push(
                    `/checkout/gateway/${placeOrderData.data.clientSecret}`
                )

            if (placeOrderData?.type === TypeOfPlaceOrder.ON_DELIVERY) {
                await push('/checkout/payment-success')
            }
        })
    }

    return (
        <form
            className="flex w-full flex-col justify-between gap-20 lg:flex-row"
            onSubmit={handleSubmit}
        >
            <div className={cn('flex flex-col gap-5', className)}>
                <PageTitle title="Payment Method" />
                <SelectPayment
                    availablePaymentMethods={cart?.availablePaymentMethods}
                    selectedPaymentMethodId={cart?.paymentMethodId}
                    onSelect={(paymentMethodId) =>
                        partialAddInfo({ paymentMethodId })
                    }
                />
                <AddGiftCard />
                <AddDiscount />
            </div>
            <OrderSummary
                url="#"
                submit
                className="mx-auto max-w-[26.875rem] lg:sticky lg:top-0"
            />
        </form>
    )
}
export default PaymentPage
