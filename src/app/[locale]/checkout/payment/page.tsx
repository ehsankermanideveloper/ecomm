'use client'
import PaymentPage from '@/components/checkout/payment'
import ContainerPrimary from '@/components/containers/primary'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'
import { selectCart } from '@/redux/cart/cartSlice'
import { useSelector } from 'react-redux'

export default function Payment() {
    const cartData = useSelector(selectCart)
    const cart = cartData?.cart
    return (
        <ContainerPrimary className="relative flex flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn
                urlLink={`/checkout/address`}
                title="Payment Method"
            />
            <PaymentPage className="w-full" cart={cart || {}} />
        </ContainerPrimary>
    )
}
