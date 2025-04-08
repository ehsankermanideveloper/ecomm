'use client'
import { useAddresses } from '@/queries/addresses/addresses'
import React from 'react'
import AddNewAddressBtn from '../../address/components/AddNewAddressBtn'
import ChooseAnAddress from '../../address/components/ChooseAnAddress'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { useCartActions } from '@/queries/cart/useCart'

export default function AddressStep() {
    const t = useTranslations()
    const { cart } = useCartActions()
    const { addresses } = useAddresses()
    return (
        <div className="relative mb-5 flex w-full flex-col lg:max-h-96 lg:gap-5">
            {addresses?.result?.length ? (
                <>
                    <div className="-top-9 end-0 -translate-y-1/2 lg:absolute lg:z-50">
                        <AddNewAddressBtn addToCart className="w-full" />
                    </div>
                    <div className="overflow-y-auto lg:pe-5">
                        <ChooseAnAddress
                            addresses={addresses?.result || []}
                            addressId={cart?.address?.id}
                        />
                    </div>
                </>
            ) : (
                <div className="flex w-full flex-col items-center gap-4">
                    <Image
                        src="/icons/empty-address.svg"
                        alt=""
                        width={250}
                        height={200}
                    />
                    <p className="text-2xl font-semibold text-grayscale-950">
                        {t('address-empty')}
                    </p>
                    <p className="text-center text-sm font-medium text-grayscale-700">
                        {t('address-empty-message')}
                    </p>
                    <AddNewAddressBtn
                        addToCart
                        className="bg-primary-700 px-4 text-white"
                    />
                </div>
            )}
        </div>
    )
}
