import Modal from '@/components/modal'
import { cn } from '@/lib/utils'
import type { FC } from 'react'
import PageTitle from '../pageTitle'
import AddressDetails from './components/AddressDetails'
import DeliveryShipping from './components/delivery-shipping'
import SelectedAddress from './components/selectedAddress'
import ShippingDetails from './components/ShippingDetails'

interface AddressPageProps {
    className?: string
}

const AddressPage: FC<AddressPageProps> = ({ className }) => {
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
