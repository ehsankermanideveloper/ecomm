import { cn } from '@/lib/utils'
import type { FC } from 'react'
import PageTitle from '../pageTitle'
import DeliveryShipping from './components/delivery-shipping'
import SelectedAddress from './components/selectedAddress'
import ShippingDetails from './components/ShippingDetails'
import ChooseAnAddress from './components/ChooseAnAddress'
import Modal from '@/components/modal'
import NewAddress from './components/NewAddress'
import AddressDetails from './components/AddressDetails'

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

            <Modal
                modalName="ChooseAnAddress"
                component={<ChooseAnAddress />}
                className="max-w-2xl"
            />
            <Modal
                modalName="NewAddress"
                component={<NewAddress />}
                className="max-w-2xl"
            />
            <Modal
                modalName="AddressDetails"
                component={<AddressDetails />}
                className="max-w-2xl"
            />
        </div>
    )
}
export default AddressPage
