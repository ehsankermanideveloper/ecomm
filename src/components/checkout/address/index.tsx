'use client'
import { cn } from '@/lib/utils'
import { useEffect, type FC } from 'react'
import PageTitle from '../pageTitle'
import DeliveryShipping from './components/delivery-shipping'
import SelectedAddress from './components/selectedAddress'
import ShippingDetails from './components/ShippingDetails'
import { useSelector } from 'react-redux'
import { selectCart } from '@/redux/cart/cartSlice'
import { useRouter } from '@/navigation'
import ContainerPrimary from '@/components/containers/primary'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'
import OrderSummary from '../cart/OrderSummary'

interface AddressPageProps {
    className?: string
}

const AddressPage: FC<AddressPageProps> = ({ className }) => {
    const { push } = useRouter()
    const { cart } = useSelector(selectCart)

    useEffect(() => {
        if (!cart?.id && cart?.cartItems?.length === 0) push('/cart')
    }, [cart])

    return (
        <ContainerPrimary className="relative flex w-full flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn
                urlLink={`/cart`}
                title="Delivery and Shipping"
            />
            <PageTitle title="Address" />
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <div className={cn('flex w-full flex-col gap-5', className)}>
                    <SelectedAddress />
                    <PageTitle title="Delivery & Shipping" />
                    <DeliveryShipping />
                    <ShippingDetails />
                </div>
                <OrderSummary
                    disabledButton={
                        cart.address === null ||
                        cart.shipmentMethodId === null ||
                        cart.scheduleDate === null
                    }
                    url={`/checkout/payment`}
                    className="relative mx-auto max-w-[26.875rem] lg:sticky lg:top-0"
                />
            </div>
        </ContainerPrimary>
    )
}
export default AddressPage
