import { cn } from '@/lib/utils'
import type { FC } from 'react'
import SelectedAddress from './components/selectedAddress'
import DeliveryShipping from './components/delivery-shipping'
import PageTitle from '../pageTitle'

interface AddressPageProps {
    className?: string
}

const AddressPage: FC<AddressPageProps> = ({ className }) => {
    return (
        <div className={cn('', className)}>
            <SelectedAddress />
            <PageTitle title="Delivery & Shipping" />
            <DeliveryShipping />
        </div>
    )
}
export default AddressPage
