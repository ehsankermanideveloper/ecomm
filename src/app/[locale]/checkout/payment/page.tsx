'use client'
import PaymentPage from '@/components/checkout/payment'
import ContainerPrimary from '@/components/containers/primary'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'
import AuthLayout from '@/layout/AuthLayout'
import { selectCart } from '@/redux/cart/cartSlice'
import { useTranslations } from 'next-intl'
import { useSelector } from 'react-redux'

export default function Payment() {
    const t = useTranslations()
    const cartData = useSelector(selectCart)
    const cart = cartData?.cart

    return (
        <AuthLayout>
            <ContainerPrimary className="relative flex flex-col gap-6 px-5 pb-20">
                <HeaderWithBackBtn
                    urlLink={`/checkout/address`}
                    title={t('payment-method')}
                />

                <PaymentPage className="w-full" cart={cart} />
            </ContainerPrimary>
        </AuthLayout>
    )
}
