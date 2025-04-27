'use client'
import AddNewAddressBtn from '@/components/checkout/address/components/AddNewAddressBtn'
import LayoutMobile from '@/components/mobileLayout'
import { cn } from '@/lib/utils'
import { useAddresses } from '@/queries/addresses/addresses'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import ShowAddress from './ShowAddress'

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
                    <li className="-mb-[1px] hidden border-b-4 border-primary-500 pb-2 lg:flex">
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
                        <AddNewAddressBtn isResponsive />
                    </li>
                </ul>

                {!addresses?.length ? (
                    <div className="flex h-[60vh] flex-col items-center justify-center">
                        <Image
                            src="/images/dashboard/noAddress.png"
                            alt=""
                            width={512}
                            height={512}
                        />
                        <p className="mt-10 text-2xl font-medium">
                            {t('address-not-register')}
                        </p>

                        {/* <AddNewAddressBtn /> */}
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
