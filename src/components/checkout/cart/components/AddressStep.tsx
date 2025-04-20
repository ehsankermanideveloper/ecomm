'use client'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { CartData } from '@/redux/cart/cartSlice'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import AddNewAddressBtn from '../../address/components/AddNewAddressBtn'
import ChooseAnAddress from '../../address/components/ChooseAnAddress'
import { useCartActions } from '@/queries/cart/useCart'

type Props = { addresses: AddressType[]; cart: CartData }

export default function AddressStep() {
    const { cart, partialAddInfo } = useCartActions()

    const { addresses } = useAddresses()
    const t = useTranslations()
    return (
        <div className="relative mb-5 flex w-full flex-col lg:max-h-96 lg:gap-5">
            
                <>
                    <div className="-top-9 end-0 -translate-y-1/2 lg:absolute lg:z-50">
                        <AddNewAddressBtn addToCart className="w-full" />
                    </div>
                    <div className="overflow-y-auto lg:pe-5">
                        <ChooseAnAddress
                            addresses={addresses?.result as AddressType[]}
                            addressId={cart?.address?.id}
                        />
                    </div>
                </>
            
        </div>
    )
}
