'use client'
import ContainerPrimary from '@/components/containers/primary'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { useRouter } from '@/navigation'
import { useCartActions } from '@/queries/cart/useCart'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'
import { useEffect, type FC } from 'react'
import OrderSummary from '../cart/OrderSummary'
import PageTitle from '../pageTitle'
import AddNewAddressBtn from './components/AddNewAddressBtn'
import DeliveryShipping from './components/delivery-shipping'
import SelectedAddress from './components/selectedAddress'
import { CartData } from '@/redux/cart/cartSlice'

interface AddressPageProps {
    className?: string
}

const AddressPage: FC<AddressPageProps> = ({ className }) => {
    const AuthLayout = dynamic(() => import('@/layout/AuthLayout'))
    const t = useTranslations()
    const translateCheckout = useTranslations()

    const { push } = useRouter()

    const { cart, partialAddInfo } = useCartActions()

    const { isDesktop } = useResponsive()

    useEffect(() => {
        if (!cart?.id && cart?.cartItems?.length === 0) push('/cart')
    }, [cart])

    return (
        <AuthLayout>
            <ContainerPrimary className="relative flex w-full flex-col gap-6 pb-20 lg:px-5 lg:pt-10">
                <HeaderWithBackBtn
                    urlLink={`/cart`}
                    title={translateCheckout('delivery-shipping')}
                />

                <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                    <div
                        className={cn('flex w-full flex-col gap-5', className)}
                    >
                        <div className="flex w-full flex-row items-center justify-between">
                            {isDesktop ? (
                                <PageTitle
                                    title={t('address')}
                                    backUrl="/cart"
                                />
                            ) : (
                                <PageTitle title={t('address')} />
                            )}
                            <AddNewAddressBtn addToCart />
                        </div>
                        <SelectedAddress />
                        <PageTitle
                            className={cn(
                                cart?.address === null && 'opacity-30'
                            )}
                            title={translateCheckout('delivery-shipping')}
                        />
                        <DeliveryShipping
                            cart={cart as CartData}
                            partialAddInfo={partialAddInfo}
                        />
                    </div>
                    <OrderSummary
                        disabledButton={
                            cart?.address === null ||
                            cart?.shipmentMethodId === null ||
                            cart?.scheduleDate === null
                        }
                        url={`/checkout/payment`}
                        className="mx-auto lg:sticky lg:top-0"
                    />
                </div>
            </ContainerPrimary>
        </AuthLayout>
    )
}
export default AddressPage
