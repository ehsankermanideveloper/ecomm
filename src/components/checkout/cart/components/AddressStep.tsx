'use client'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import ChooseAnAddress from '../../address/components/ChooseAnAddress'
import GoogleProvider from '@/appProviders/GoogleProvider'
import useResponsive from '@/lib/useResponsive'
import AddNewAddressBtn from '../../address/components/AddNewAddressBtn'

export default function AddressStep() {
    const { cart } = useCartActions()
    const { isDesktop } = useResponsive()

    const { addresses } = useAddresses()
    return (
        <GoogleProvider>
            <div className="relative mb-5 flex w-full flex-col lg:max-h-[60vh] lg:gap-5 ">
                {!isDesktop && (
                    <AddNewAddressBtn addToCart className=" w-full my-4" />
                )}
                <div className="overflow-y-auto lg:pe-5 ">
                    <ChooseAnAddress
                        addresses={addresses?.result as AddressType[]}
                        addressId={cart?.address?.id}
                    />
                </div>
            </div>
        </GoogleProvider>
    )
}
