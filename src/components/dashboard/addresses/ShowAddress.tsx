import NewAddress from '@/components/dashboard/addresses/NewAddress/NewAddress'
import ShowLocationMap from '@/components/map/ShowLocationMap'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import useLocale from '@/hooks/useLocale'
import { Edit2, LocationAdd, Map, More, Trash } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { ReactNode, useCallback, useRef, useState, type FC } from 'react'
import DeleteAddress from './deleteAddress'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import CustomModal from '@/components/modals/CustomModal'
import { toast } from 'react-toastify'
import AddNewAddressModal from '@/components/checkout/address/components/AddNewAddressModal'
import OptionButton from '@/components/optionButton'
import GoogleProvider from '@/appProviders/GoogleProvider'

interface ShowAddressProps {
    address: AddressType
    className?: string
    refetch?: () => void
}

const ShowAddress: FC<ShowAddressProps> = ({ address, className, refetch }) => {
    const t = useTranslations()
    const [activeType, setActionType] = useState<
        'edit' | 'delete' | undefined
    >()

    const addressId = address?.id

    const { deleteAddress, refetch: refetchAddress } = useAddresses()

    const ShowField = ({
        title,
        value,
        className,
    }: {
        title: string
        value: ReactNode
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
    const handleDelete = useCallback(() => {
        if (addressId)
            deleteAddress.mutateAsync(addressId).then(async (res) => {
                if (res?.success) {
                    setActionType(undefined)
                    toast.success(res?.snackbar?.message)
                    await refetchAddress()
                } else {
                    setActionType(undefined)
                    toast.error(res?.snackbar?.message)
                }
            })
    }, [addressId])

    const UpdateModalHeader = () => (
        <div className="relative flex flex-col px-4 py-3">
            <div className="-mt-2 mb-2 flex aspect-square w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <div className="flex aspect-square w-9 items-center justify-center rounded-full bg-primary-100">
                    <LocationAdd size={20} />
                </div>
            </div>
            <div>
                <p className="text-lg font-semibold">{t('address-update')}</p>
                <p className="text-sm font-medium text-grayscale-700">
                    {t('address-add-new-here')}
                </p>
            </div>
        </div>
    )
    const DeleteModalContent = () => (
        <div className="relative w-full p-6">
            <div className="absolute start-6 top-2 flex aspect-square w-12 items-center justify-center rounded-full bg-error-50">
                <div className="flex aspect-square w-8 items-center justify-center rounded-full bg-error-100">
                    <Trash className="h-5 w-5 text-error-600" />
                </div>
            </div>
            <div className="flex flex-col gap-4 pt-10">
                <p className="text-lg font-semibold text-grayscale-950">
                    {t('address-delete')}
                </p>
                <p className="text-sm text-grayscale-700">
                    {t('address-delete-massage')}
                </p>
                <div className="flex justify-end gap-2">
                    <Button
                        variant="outline"
                        onClick={() => setActionType(undefined)}
                    >
                        {t('cancel')}
                    </Button>
                    <Button
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={deleteAddress.isPending}
                    >
                        {deleteAddress.isPending
                            ? t('deleting')
                            : t('address-delete')}
                    </Button>
                </div>
            </div>
        </div>
    )

    const EditAddressModal = () => (
        <GoogleProvider>
            <div className="h-full overflow-y-auto">
                <UpdateModalHeader />
                <AddNewAddressModal
                    address={address}
                    onClose={async () => {
                        setActionType(undefined)
                    }}
                    className="px-4"
                />
            </div>
        </GoogleProvider>
    )

    return (
        <>
            <Modal2
                trigger=""
                modalName=""
                open={!!activeType}
                onClose={async () => {
                    setActionType(undefined)
                }}
                component={
                    <>
                        {activeType === 'edit' && <EditAddressModal />}
                        {activeType === 'delete' && <DeleteModalContent />}
                    </>
                }
                className={cn(
                    'px-0',
                    activeType === 'delete' ? 'h-auto lg:max-w-[30rem]' : '',
                    activeType === 'edit' ? 'max-h-[92vh] max-w-[40rem]' : ''
                )}
            />
            <div className={cn('h-full w-full', className)}>
                <section className="my-4 flex flex-row items-center justify-between">
                    <span className="flex flex-row items-center justify-start gap-4 text-xl font-bold text-gray-950">
                        <Image
                            width={100}
                            priority={false}
                            height={100}
                            className="h-12 w-12"
                            alt=""
                            src={'/images/icons/user.svg'}
                        />
                        {address?.name}
                    </span>
                    {address?.isDefault && (
                        <span className="mx-5 me-auto rounded-full bg-success-50 px-2 py-0.5 text-xs font-medium text-success-700">
                            {t('default')}
                        </span>
                    )}
                    <OptionButton
                        options={[
                            {
                                title: (
                                    <div className="flex items-center gap-1">
                                        <Edit2 size={18} />
                                        {t('Edit-Address')}
                                    </div>
                                ),
                                action: () => {
                                    setActionType('edit')
                                },
                            },
                            {
                                title: (
                                    <div className="flex items-center gap-1 text-error-600">
                                        <Trash size={18} />
                                        {t('address-delete')}
                                    </div>
                                ),
                                action: () => setActionType('delete'),
                            },
                        ]}
                    />
                </section>
                <span className="w-full py-4 text-xl font-semibold text-gray-950">
                    {address?.postalAddress}
                </span>
                <section className="my-2 flex flex-col-reverse gap-4 lg:grid lg:grid-cols-12">
                    {address?.location && (
                        <ShowLocationMap
                            marker={address?.location}
                            zoom={13}
                            className="col-span-12 h-96 w-full overflow-hidden rounded-3xl lg:col-span-8"
                        />
                    )}
                    <div className="col-span-12 grid grid-cols-1 grid-rows-2 gap-2 lg:col-span-4 lg:grid-rows-6">
                        <ShowField
                            title={t('city')}
                            className="col-span-1 lg:col-span-3"
                            value={address?.city?.name}
                        />
                        <ShowField
                            className="col-span-1 lg:col-span-3"
                            title={t('zip-code')}
                            value={address?.postalCode}
                        />
                        <ShowField
                            className="col-span-1 lg:col-span-3"
                            title={t('phone-number')}
                            value={address?.phone}
                        />

                        <ShowField
                            className="col-span-1 lg:col-span-3"
                            title={t('address-pin')}
                            value={
                                <a
                                    href={`https://maps.google.com/?q=${address?.location?.latitude},${address?.location?.longitude}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline"
                                >
                                    <Map size={16} />
                                    <span>{address?.postalAddress}</span>
                                </a>
                            }
                        />
                    </div>
                </section>
            </div>
        </>
    )
}
export default ShowAddress
