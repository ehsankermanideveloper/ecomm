'use client'
import AddNewAddressBtn from '@/components/checkout/address/components/AddNewAddressBtn'
import LayoutMobile from '@/components/mobileLayout'
import { cn } from '@/lib/utils'
import { useAddresses } from '@/queries/addresses/addresses'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import ShowAddress from './ShowAddress'
import { Button } from '@/components/ui/button'
import { LocationAdd } from 'iconsax-react'

type Props = {
    className?: string
}
export default function Addresses({ className }: Props) {
    const t = useTranslations()
    const { addresses: addressList, refetch } = useAddresses()
    const addresses = addressList?.result

    return (
        <LayoutMobile
            title={t('locations')}
            backUrl="/dashboard"
            className={cn('', className)}
        >
            <div className="flex h-full flex-col rounded-2xl bg-white py-7">
                <ul className="mb-1 flex w-full justify-between text-lg font-medium">
                    <li className="-mb-[1px] hidden pb-2 lg:flex">
                        <button
                            type="button"
                            className="flex items-center gap-2.5 capitalize text-primary-500"
                        >
                            {t('my-addresses')}
                            <div className="flex aspect-square w-5 items-center justify-center rounded-full bg-primary-500 text-xs text-white">
                                {addresses?.length}
                            </div>
                        </button>
                    </li>
                    <li className="w-fit">
                        {(addresses ?? [])?.length > 0 && (
                            <AddNewAddressBtn isResponsive />
                        )}
                    </li>
                </ul>

                {!addresses?.length ? (
                    <div className="flex h-[60vh] flex-col items-center justify-center gap-4">
                        <Image
                            src="/images/dashboard/noAddress.svg"
                            alt=""
                            width={250}
                            height={200}
                        />
                        <p className="text-2xl font-semibold">
                            {t('address-not-register')}
                        </p>
                        <p className="max-w-[414px] text-center text-sm font-medium text-grayscale-700">
                            Looks like you haven’t added any addresses yet.
                            Start by adding your address for faster and more
                            accurate deliveries!
                        </p>

                        <AddNewAddressBtn className="bg-primary-600 px-4 py-2.5 text-white" />
                    </div>
                ) : (
                    <div className="flex flex-col divide-y-2">
                        {addresses?.map((address) => (
                            <ShowAddress
                                refetch={refetch}
                                className="pt-8"
                                key={address?.id}
                                address={address}
                            />
                        ))}
                    </div>
                )}
            </div>
        </LayoutMobile>
    )
}
