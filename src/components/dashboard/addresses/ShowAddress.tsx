import NewAddress from '@/components/checkout/address/components/NewAddress/NewAddress'
import ShowLocationMap from '@/components/map/ShowLocationMap'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { ResultAddress } from '@/queries/addresses/addresses'
import { More } from 'iconsax-react'
import Image from 'next/image'
import { useRef, type FC } from 'react'

interface ShowAddressProps {
    address: ResultAddress
    className?: string
}

const ShowAddress: FC<ShowAddressProps> = ({ address, className }) => {
    const editAddressRef = useRef(null)

    const handleEditAddress = (e) => {
        if (editAddressRef?.current) {
            editAddressRef.current.click()
        }
    }

    const ShowField = ({ title, value }: { title: string; value: string }) => (
        <span className="flex flex-col justify-start text-base font-medium text-gray-500">
            {title}
            <span className="text-xl font-semibold text-gray-950">{value}</span>
        </span>
    )

    return (
        <div className={cn("h-full w-full",className)}>
            <Modal2
                trigger={
                    <Button
                        ref={editAddressRef}
                        variant="outline"
                        className="hidden rounded-lg bg-primary-50 p-3 text-[#2B59C3]"
                    >
                        editAddress
                    </Button>
                }
                modalName="New Address"
                component={NewAddress}
                className="top-0 max-w-2xl lg:top-[50%]"
            />
            <section className="flex flex-row items-center justify-between">
                <span className="flex flex-row items-center justify-start gap-4 text-xl font-bold text-gray-950">
                    <Image
                        width={100}
                        height={100}
                        className="h-12 w-12"
                        alt=""
                        src={'/images/icons/user.svg'}
                    />
                    {address?.name}
                </span>
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <Button className="h-12 w-12 rounded-full bg-white p-0 shadow-sm lg:rounded-lg lg:bg-gray-100">
                            <More className="rotate-90 text-gray-950" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>
                            <Button variant="ghost" onClick={handleEditAddress}>
                                Edit Address
                            </Button>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Button variant="ghost" onClick={handleEditAddress}>
                                Delete Address
                            </Button>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </section>
            <span className="w-full text-xl font-semibold text-gray-950">
                {address?.postalAddress}
            </span>
            <section className="grid grid-cols-12 gap-6">
                {address?.location && (
                    <ShowLocationMap
                        marker={address?.location}
                        className="h-96 w-full col-span-9 rounded-3xl overflow-hidden"
                    />
                )}
                <div className='col-span-3 flex flex-col gap-6'>
                    <ShowField title="City" value={address?.city?.name} />
                    <ShowField title="ZipCode" value={address?.postalCode} />
                    <ShowField title="Phone Number" value={address?.phone} />
                </div>
            </section>
        </div>
    )
}
export default ShowAddress
