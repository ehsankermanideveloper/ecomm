'use client'
import GoogleProvider from '@/appProviders/GoogleProvider'
import AddNewAddressBtn from '@/components/checkout/address/components/AddNewAddressBtn'
import AddressCart from '@/components/checkout/address/components/ChooseAnAddress/AddressCart'
import Loading from '@/components/loading'
import LayoutMobile from '@/components/mobileLayout'
import { cn } from '@/lib/utils'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useTranslations } from 'next-intl'
import Image from 'next/image'

type Props = {
    className?: string
}
export default function Addresses({ className }: Props) {
    const t = useTranslations()
    const { addresses: addressList, isAddressesPending } = useAddresses()
    const addresses = addressList?.result ?? []

    const defaultAddress = addresses?.find((a) => a.isDefault === true)
    const otherAddress = addresses?.filter((a) => a.isDefault === false) ?? []

    if (isAddressesPending)
        return (
            <LayoutMobile
                title={t('locations')}
                backUrl="/dashboard/overview"
                className={cn(className, 'bg-white !px-4 !py-2')}
            >
                <div className="flex h-full min-h-96 items-center justify-center">
                    <Loading type="circle" className="h-12 w-12" />
                </div>
            </LayoutMobile>
        )
    return (
        <LayoutMobile
            title={t('locations')}
            backUrl="/dashboard/overview"
            className={cn(className, 'bg-white !px-4 !py-2')}
        >
            <GoogleProvider>
                <div className="flex h-full flex-col gap-6 rounded-2xl bg-white py-7">
                    <ul className="mb-1 flex w-full items-center justify-between text-lg">
                        <li className="hidden items-center gap-2.5 pb-2 text-2xl font-semibold capitalize lg:flex">
                            {t('my-addresses')}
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
                   loading="lazy"
                                src="/images/dashboard/noAddress.svg"
                                alt=""
                                width={250}
                                height={200}
                            />
                            <p className="text-2xl font-semibold">
                                {t('address-not-register')}
                            </p>
                            <p className="max-w-[414px] text-center text-sm font-medium text-grayscale-700">
                                {t('address-empty-message')}
                            </p>

                            <AddNewAddressBtn className="bg-primary-600 px-4 py-2.5 text-white" />
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4">
                            {defaultAddress && (
                                <>
                                    <p className="text-base font-semibold text-grayscale-950">
                                        {t('default-address')}
                                    </p>

                                    <AddressCart
                                        addressId={defaultAddress?.id}
                                        address={defaultAddress as AddressType}
                                        type="preview"
                                    />
                                </>
                            )}

                            {otherAddress?.length > 0 && (
                                <>
                                    <p className="text-base font-semibold text-grayscale-950">
                                        {t('other-address')}
                                    </p>
                                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                                        {otherAddress?.map((address) => {
                                            return (
                                                <AddressCart
                                                    addressId={address?.id}
                                                    address={address}
                                                    type="preview"
                                                    key={address?.id}
                                                />
                                            )
                                        })}
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </GoogleProvider>
        </LayoutMobile>
    )
}
