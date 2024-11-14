'use client'
import NewAddress from '@/components/dashboard/addresses/NewAddress/NewAddress'
import HeaderMobile from '@/components/mobileLayout/headerMobile'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { useAddresses } from '@/queries/addresses/addresses'
import { Add, Location, LocationAdd } from 'iconsax-react'
import ShowAddress from './ShowAddress'

type Props = {
    className?: string
}
export default function Addresses({ className }: Props) {
    const { addresses: addressList, refetch } = useAddresses()
    const { isDesktop } = useResponsive()
    const addresses = addressList?.result

    return (
        <div className={cn('', className)}>
            <HeaderMobile
                title="Locations"
                className="mb-8 lg:hidden"
                backLink="/dashboard"
            />

            <ul className="mb-10 flex w-full justify-between text-lg font-medium">
                <li className="-mb-[1px] hidden border-b-4 border-primary-500 pb-2 lg:flex">
                    <button
                        type="button"
                        className="flex items-center gap-2.5 capitalize text-primary-500"
                    >
                        My Addresses
                        <div className="flex aspect-square w-5 items-center justify-center rounded-full bg-primary-500 text-xs text-white">
                            {addresses?.length}
                        </div>
                    </button>
                </li>
                <li className="w-fit">
                    <Modal2
                        trigger={
                            isDesktop ? (
                                <Button
                                    variant="outline"
                                    className="rounded-lg bg-primary-50 p-3 text-[#2B59C3]"
                                >
                                    <span className="hidden flex-row justify-start gap-1 lg:flex">
                                        <LocationAdd size="1.25rem" />
                                        Add New address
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
                        modalName={
                            <div>
                                <div className="flex aspect-square w-14 items-center justify-center rounded-full bg-primary-50">
                                    <div className="flex aspect-square w-10 items-center justify-center rounded-full bg-primary-100">
                                        <Location
                                            size={20}
                                            className="text-primary-600"
                                        />
                                    </div>
                                </div>

                                <div className="mt-5">
                                    <p className="text-lg font-semibold text-grayscale-950">
                                        Address Details
                                    </p>
                                    <p className="text-sm font-medium text-grayscale-700">
                                        This blog post has been published. Team
                                        members will be able to edit this post
                                        and republish changes.
                                    </p>
                                </div>
                            </div>
                        }
                        component={NewAddress}
                        className="top-0 max-w-[40rem] lg:top-[50%] lg:h-[85vh]"
                    />
                </li>
            </ul>

            {!addresses?.length ? (
                <div className="flex h-[60vh] flex-col items-center justify-center">
                    <img src="/images/dashboard/noAddress.png" alt="" />
                    <p className="mt-10 text-2xl font-medium">
                        You haven't Registered an Address yet.
                    </p>
                    <Modal2
                        trigger={
                            <Button
                                variant="outline"
                                className="mt-4 rounded-lg bg-primary-50 p-3 text-[#2B59C3]"
                            >
                                <LocationAdd size="1.25rem" />
                                Add New address
                            </Button>
                        }
                        modalName={
                            <div>
                                <div className="flex aspect-square w-14 items-center justify-center rounded-full bg-primary-50">
                                    <div className="flex aspect-square w-10 items-center justify-center rounded-full bg-primary-100">
                                        <Location
                                            size={20}
                                            className="text-primary-600"
                                        />
                                    </div>
                                </div>

                                <div className="mt-5">
                                    <p className="text-lg font-semibold text-grayscale-950">
                                        Edit Address
                                    </p>
                                    <p className="text-sm font-medium text-grayscale-700">
                                        This blog post has been published. Team
                                        members will be able to edit this post
                                        and republish changes.
                                    </p>
                                </div>
                            </div>
                        }
                        component={NewAddress}
                        className="top-0 max-w-[40rem] lg:top-[50%] lg:h-[85vh]"
                    />
                </div>
            ) : (
                <div className="flex flex-col gap-10 divide-y-2">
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
    )
}
