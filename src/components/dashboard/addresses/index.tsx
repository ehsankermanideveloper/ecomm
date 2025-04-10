'use client'
import NewAddress from '@/components/dashboard/addresses/NewAddress/NewAddress'
import LayoutMobile from '@/components/mobileLayout'
import CustomModal from '@/components/modals/CustomModal'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { useAddresses } from '@/queries/addresses/addresses'
import { Add, LocationAdd } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import ShowAddress from './ShowAddress'
import Image from 'next/image'

type Props = {
    className?: string
}
export default function Addresses({ className }: Props) {
    const t = useTranslations()
    const { addresses: addressList, refetch } = useAddresses()
    const { isDesktop } = useResponsive()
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
                        <CustomModal
                            trigger={
                                isDesktop ? (
                                    <Button
                                        variant="outline"
                                        className="rounded-lg bg-primary-50 p-3 text-[#2B59C3]"
                                    >
                                        <span className="hidden flex-row justify-start gap-1 lg:flex">
                                            <LocationAdd size="1.25rem" />
                                            {t('address-add-new')}
                                        </span>
                                    </Button>
                                ) : (
                                    <Button
                                        variant="default"
                                        className="fixed bottom-24 end-7 z-50 h-14 w-14 rounded-full p-0 lg:hidden"
                                    >
                                        <Add size={50} />
                                    </Button>
                                )
                            }
                            modalName={''}
                            component={(props) => (
                                <NewAddress
                                    handleClose={() => {
                                        props.handleClose()
                                    }}
                                />
                            )}
                            className="top-0 max-w-[40rem] lg:top-[50%] lg:h-[85vh]"
                        />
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
                        <CustomModal
                            trigger={
                                <Button
                                    variant="outline"
                                    className="mt-4 rounded-lg bg-primary-50 p-3 text-[#2B59C3]"
                                >
                                    <LocationAdd size="1.25rem" />
                                    {t('address-add-new')}
                                </Button>
                            }
                            modalName={''}
                            component={(props) => (
                                <NewAddress
                                    handleClose={() => {
                                        props.handleClose()
                                    }}
                                />
                            )}
                            className="top-0 max-w-[40rem] lg:top-[50%] lg:h-[85vh]"
                        />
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
