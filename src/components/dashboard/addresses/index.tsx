'use client'
import NewAddress from '@/components/checkout/address/components/NewAddress/NewAddress'
import HeaderMobile from '@/components/mobileLayout/headerMobile'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useAddresses } from '@/queries/addresses/addresses'
import { LocationAdd } from 'iconsax-react'
import ShowAddress from './ShowAddress'

type Props = {
    className?: string
}
export default function Addresses({ className }: Props) {
    const { getAddresses } = useAddresses()
    const addresses = getAddresses?.data?.pages

    return (
        <div className={cn('', className)}>
            <HeaderMobile
                title="Addresses"
                className="mb-8 lg:hidden"
                backLink="/dashboard"
            />

            <ul className="mb-10 flex w-full justify-between text-lg font-medium">
                <li className="-mb-[1px] border-b-4 border-primary-500 pb-2">
                    <button className="flex items-center gap-2.5 capitalize text-primary-500">
                        My Addresses
                        <div className="flex aspect-square w-5 items-center justify-center rounded-full bg-primary-500 text-xs text-white">
                            {addresses?.[0]?.result?.length}
                        </div>
                    </button>
                </li>
                <li className="w-fit">
                    <Modal2
                        trigger={
                            <Button
                                variant="outline"
                                className="rounded-lg bg-primary-50 p-3 text-[#2B59C3]"
                            >
                                <LocationAdd size="1.25rem" />
                                Add New address
                            </Button>
                        }
                        modalName="New Address"
                        component={NewAddress}
                        className="top-0 max-w-2xl lg:top-[50%]"
                    />
                </li>
            </ul>

            {!addresses?.length ? (
                <div className="flex h-[60vh] flex-col items-center justify-center">
                    <img src="/images/dashboard/noAddress.png" />
                    <p className="mt-10 text-2xl font-medium">
                        You haven't Registered an Address yet.
                    </p>
                    <Modal2
                        trigger={
                            <Button
                                variant="outline"
                                className="rounded-lg bg-primary-50 p-3 text-[#2B59C3]"
                            >
                                <LocationAdd size="1.25rem" />
                                Add New address
                            </Button>
                        }
                        modalName="New Address"
                        component={NewAddress}
                        className="top-0 max-w-2xl lg:top-[50%]"
                    />
                </div>
            ) : (
                <div className="flex flex-col gap-10 divide-y-2">
                    {addresses?.map((page) =>
                        page?.result?.map((address) => (
                            <ShowAddress
                                className="pt-8"
                                key={address?.id}
                                address={address}
                            />
                        ))
                    )}
                </div>
            )}
        </div>
    )
}
