'use client'
import { cn } from '@/lib/utils'
import type { FC } from 'react'
import PageTitle from '../pageTitle'
import DeliveryShipping from './components/delivery-shipping'
import SelectedAddress from './components/selectedAddress'
import ShippingDetails from './components/ShippingDetails'
import { useSelector } from 'react-redux'
import { selectCart } from '@/redux/cart/cartSlice'
import { useRouter } from '@/navigation'

interface AddressPageProps {
    className?: string
}

const AddressPage: FC<AddressPageProps> = ({ className }) => {
    const { push } = useRouter()
    const { cart } = useSelector(selectCart)
    if (cart.cartItems.length === 0) push('/cart')

    return (
        <div className={cn('flex flex-col gap-5', className)}>
            <SelectedAddress />
            <PageTitle title="Delivery & Shipping" />
            <DeliveryShipping />
            <ShippingDetails />
        </div>
    )
}
export default AddressPage
