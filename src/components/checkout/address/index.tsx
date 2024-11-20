'use client'
import ContainerPrimary from '@/components/containers/primary'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'
import { cn } from '@/lib/utils'
import { useRouter } from '@/navigation'
import { useCartActions } from '@/queries/cart/useCart'
import { useEffect, type FC } from 'react'
import OrderSummary from '../cart/OrderSummary'
import PageTitle from '../pageTitle'
import DeliveryShipping from './components/delivery-shipping'
import SelectedAddress from './components/selectedAddress'
import useResponsive from '@/lib/useResponsive'
import { useTranslations } from 'next-intl'

interface AddressPageProps {
    className?: string
}

const AddressPage: FC<AddressPageProps> = ({ className }) => {
    const t = useTranslations()
    const translateCheckout = useTranslations('checkoutProduct')
    const { push } = useRouter()
    const { cart: cartData } = useCartActions()
    const cart = cartData?.result
    const { isDesktop } = useResponsive()
    useEffect(() => {
        if (!cart?.id && cart?.cartItems?.length === 0) push('/cart')
    }, [cart])

    return (
        <ContainerPrimary className="relative flex w-full flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn
                urlLink={`/cart`}
                title={translateCheckout('delivery-shipping')}
            />

            {isDesktop ? (
                <PageTitle title={t('address')} backUrl="/cart" />
            ) : (
                <PageTitle title={t('address')} />
            )}
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <div className={cn('flex w-full flex-col gap-5', className)}>
                    <SelectedAddress />
                    <PageTitle title={translateCheckout('delivery-shipping')} />
                    <DeliveryShipping />
                </div>
                <OrderSummary
                    disabledButton={
                        cart?.address === null ||
                        cart?.shipmentMethodId === null ||
                        cart?.scheduleDate === null
                    }
                    url={`/checkout/payment`}
                    className="relative mx-auto max-w-[26.875rem] lg:sticky lg:top-0"
                />
            </div>
        </ContainerPrimary>
    )
}
export default AddressPage
