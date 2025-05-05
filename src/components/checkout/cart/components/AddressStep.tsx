'use client'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import ChooseAnAddress from '../../address/components/ChooseAnAddress'

export default function AddressStep() {
    const { cart } = useCartActions()

    const { addresses } = useAddresses()
    return (
        <div className="relative mb-5 flex w-full flex-col lg:max-h-[60vh] lg:gap-5">
            <div className="overflow-y-auto  lg:pe-5">
                <ChooseAnAddress
                    addresses={addresses?.result as AddressType[]}
                    addressId={cart?.address?.id}
                />
            </div>
        </div>
    )
}
