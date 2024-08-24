'use client'
import { cn } from '@/lib/utils'
import type { FC } from 'react'
import PageTitle from '../pageTitle'
import SelectPayment from './components/selectPayment'
import AddGiftCard from './components/addGiftCard'
import AddDiscount from './components/addDiscount'
import { useRouter } from '@/navigation'
import { useSelector } from 'react-redux'
import { selectCart } from '@/redux/cart/cartSlice'
import { useCartActions } from '@/queries/cart/useCart'

interface PaymentPageProps {
    className?: string
}

const PaymentPage: FC<PaymentPageProps> = ({ className }) => {
    const { push } = useRouter()
    const cartData = useSelector(selectCart)
    const cart = cartData?.cart
    const { partialAddInfo } = useCartActions()
    if (cart?.cartItems?.length === 0) push('/cart')

    return (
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
    )
}
export default PaymentPage
