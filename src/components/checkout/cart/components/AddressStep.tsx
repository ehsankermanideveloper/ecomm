'use client'
import { AddressType } from '@/queries/addresses/addresses'
import { CartData } from '@/redux/cart/cartSlice'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import AddNewAddressBtn from '../../address/components/AddNewAddressBtn'
import ChooseAnAddress from '../../address/components/ChooseAnAddress'

type Props = { addresses: AddressType[]; cart: CartData }

export default function AddressStep({ addresses, cart }: Props) {
    const t = useTranslations()
    return (
        <div className="relative mb-5 flex w-full flex-col lg:max-h-96 lg:gap-5">
            {addresses?.length ? (
                <>
                    <div className="-top-9 end-0 -translate-y-1/2 lg:absolute lg:z-50">
                        <AddNewAddressBtn addToCart className="w-full" />
                    </div>
                    <div className="overflow-y-auto lg:pe-5">
                        <ChooseAnAddress
                            addresses={addresses as AddressType[]}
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
