import NewAddress from '@/components/dashboard/addresses/NewAddress/NewAddress'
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
import { Location, More, Trash } from 'iconsax-react'
import Image from 'next/image'
import { useRef, type FC } from 'react'
import DeleteAddress from './deleteAddress'
import { useTranslations } from 'next-intl'
import useLocale from '@/hooks/useLocale'

interface ShowAddressProps {
    address: ResultAddress
    className?: string
    refetch?: () => void
}

const ShowAddress: FC<ShowAddressProps> = ({ address, className, refetch }) => {
    const t = useTranslations()
    const { locale } = useLocale()
    const editAddressRef = useRef<HTMLButtonElement | null>(null)
    const deleteAddressRef = useRef<HTMLButtonElement | null>(null)

    const handleEditAddress = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (editAddressRef?.current) {
            editAddressRef.current.click()
        }
    }
    const handleDeleteAddress = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (deleteAddressRef?.current) {
            deleteAddressRef.current.click()
        }
    }

    const ShowField = ({
        title,
        value,
        className,
    }: {
        title: string
        value: string
        className?: string
    }) => (
        <span
            className={cn(
                'flex flex-col justify-start text-base font-medium text-gray-500',
                className
            )}
        >
            {title}
            <span className="text-xl font-semibold text-gray-950">{value}</span>
        </span>
    )

    return (
        <div className={cn('h-full w-full', className)}>
            <Modal2
                onClose={refetch}
                componentProps={{ address }}
                trigger={
                    <Button
                        ref={editAddressRef}
                        variant="outline"
                        className="hidden rounded-lg bg-primary-50 p-3 text-[#2B59C3]"
                    >
                        {t('address-details')}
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
                                {t('address-details')}
                            </p>
                            <p className="text-sm font-medium text-grayscale-700">
                                {t('edit-description')}
                            </p>
                        </div>
                    </div>
                }
                component={NewAddress}
                className="top-0 max-w-[40rem] lg:top-[50%] lg:h-[85vh]"
            />
            <Modal2
                onClose={refetch}
                trigger={
                    <Button
                        ref={deleteAddressRef}
                        variant="outline"
                        className="hidden rounded-lg bg-primary-50 p-3 text-[#2B59C3]"
                    >
                        delete
                    </Button>
                }
                componentProps={{ address }}
                modalName={
                    <div className="mb-10">
                        <div className="flex aspect-square w-14 items-center justify-center rounded-full bg-error-50">
                            <div className="flex aspect-square w-10 items-center justify-center rounded-full bg-error-100">
                                <Trash size={20} className="text-error-500" />
                            </div>
                        </div>

                        <div className="mt-5">
                            <p className="text-lg font-semibold text-grayscale-950">
                                {t('accept-sure')}
                            </p>
                            <p className="text-sm font-medium text-grayscale-700">
                                {t('accept-want')}
                            </p>
                        </div>
                    </div>
                }
                component={DeleteAddress}
                className="max-h-fit max-w-lg lg:top-[50%]"
            />
            <section className="my-4 flex flex-row items-center justify-between">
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
                <DropdownMenu dir={locale?.direction}>
                    <DropdownMenuTrigger>
                        <Button className="h-12 w-12 rounded-full bg-white p-0 shadow-sm lg:rounded-lg lg:bg-gray-100">
                            <More className="rotate-90 text-gray-950" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>
                            <Button variant="ghost" onClick={handleEditAddress}>
                                {t('address-edit')}
                            </Button>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Button
                                variant="ghost"
                                onClick={handleDeleteAddress}
                            >
                                {t('address-delete')}
                            </Button>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </section>
            <span className="w-full py-4 text-xl font-semibold text-gray-950">
                {address?.postalAddress}
            </span>
            <section className="my-2 flex flex-col-reverse gap-4 lg:grid lg:grid-cols-12">
                {address?.location && (
                    <ShowLocationMap
                        marker={address?.location}
                        zoom={13}
                        className="col-span-12 h-96 w-full overflow-hidden rounded-3xl lg:col-span-9"
                    />
                )}
                <div className="col-span-12 grid grid-cols-2 grid-rows-2 lg:col-span-3 lg:grid-rows-6">
                    <ShowField
                        title={t('city')}
                        className="col-span-1 lg:col-span-2"
                        value={address?.city?.name}
                    />
                    <ShowField
                        className="col-span-1 lg:col-span-2"
                        title={t('zip-code')}
                        value={address?.postalCode}
                    />
                    <ShowField
                        className="col-span-1 lg:col-span-2"
                        title={t('phone-number')}
                        value={address?.phone}
                    />
                </div>
            </section>
        </div>
    )
}
export default ShowAddress
