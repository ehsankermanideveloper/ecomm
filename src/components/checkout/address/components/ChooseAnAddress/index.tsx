'use client'
import Image from 'next/image'
import Modal2 from '@/components/modals/modal2'
import OptionButton from '@/components/optionButton'
import { Button } from '@/components/ui/button'
import marker from '@/icons/marker.svg'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import {
    CallCalling,
    Edit2,
    Location,
    LocationAdd,
    Map,
    Trash,
    User,
} from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FC, useCallback, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import AddNewAddressModal from '../AddNewAddressModal'
import AddNewAddressBtn from '../AddNewAddressBtn'
import GoogleProvider from '@/appProviders/GoogleProvider'

const googleApiKey = process.env.NEXT_PUBLIC_GOOGLE_API_MAP

interface ChooseAnAddressProps {
    addressId?: string
    addresses?: AddressType[]
    handleClose?: () => void
}

const ChooseAnAddress: FC<ChooseAnAddressProps> = ({
    handleClose,
    addressId,
    addresses,
}) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const [activeType, setActionType] = useState<
        'edit' | 'delete' | undefined
    >()
    const [selectedAddress, setSelectedAddress] = useState<
        AddressType | undefined
    >()

    const { deleteAddress, refetch: refetchAddress } = useAddresses()
    const { partialAddInfo, refetch: refetchCart } = useCartActions()

    useEffect(() => {
        if (addresses && addresses.length > 0) {
            const isAddressIdValid = addresses.some(
                (addr) => addr.id === addressId
            )
            if (!addressId || !isAddressIdValid) {
                const defaultAddress =
                    addresses.find((addr) => addr.isDefault) || addresses[0]
                const defaultAddressId = defaultAddress.id
                partialAddInfo({ addressId: defaultAddressId })
            }
        }
    }, [addressId, addresses, partialAddInfo])

    const handleSelectAddress = useCallback(
        async (id: string) => {
            if (id) {
                partialAddInfo({ addressId: id }).finally(() => {
                    handleClose?.()
                })
            }
        },
        [partialAddInfo, handleClose]
    )

    const handleDelete = useCallback(() => {
        if (addressId)
            deleteAddress.mutateAsync(addressId).then(async (res) => {
                if (res?.success) {
                    setActionType(undefined)
                    toast.success(res?.snackbar?.message)
                    await refetchAddress()
                    await refetchCart()
                } else {
                    setActionType(undefined)
                    toast.error(res?.snackbar?.message)
                }
            })
    }, [addressId])

    const sortedAddresses = addresses
        ? [...addresses].sort((a, b) => {
              if (a.id === addressId) return -1
              if (b.id === addressId) return 1
              return 0
          })
        : []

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

    const getMapUrl = useCallback(
        (latitude?: number, longitude?: number) =>
            `https://maps.googleapis.com/maps/api/staticmap?center=${latitude},${longitude}&zoom=15&size=150x150&maptype=roadmap&key=${googleApiKey}&markers=icon:${marker}%7C${latitude},${longitude}`,
        [googleApiKey]
    )

    const EditAddressModal = () => (
        <div className="h-full overflow-y-auto">
            <UpdateModalHeader />
            <GoogleProvider>
                <AddNewAddressModal
                    address={selectedAddress}
                    onClose={async () => {
                        setActionType(undefined)
                        await refetchCart()
                    }}
                    className="px-4"
                />
            </GoogleProvider>
        </div>
    )

    return (
        <>
            <Modal2
                trigger=""
                modalName=""
                open={!!activeType}
                onClose={async () => {
                    setActionType(undefined)
                    // await refetchCart()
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
                    activeType === 'edit' ? 'h-[92vh] max-w-[40rem]' : ''
                )}
            />
            {sortedAddresses?.length === 0 && (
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

            <div className="flex flex-col gap-3">
                {sortedAddresses.map((address) => {
                    const {
                        id,
                        postalAddress,
                        name,
                        location,
                        phone,
                        city,
                        country,
                        postalCode,
                        additionalForAddress,
                        isDefault,
                        deliveryDescription,
                        label,
                    } = address

                    return (
                        <label
                            htmlFor={id}
                            key={id}
                            className="flex cursor-pointer flex-row items-start gap-3"
                        >
                            {isDesktop && (
                                <input
                                    type="radio"
                                    value={id}
                                    id={id}
                                    checked={addressId === id}
                                    className="mt-5"
                                    name="address"
                                    onChange={(e) =>
                                        handleSelectAddress(e.target.value)
                                    }
                                />
                            )}
                            <div className="flex w-full flex-col gap-5 rounded-2xl border border-grayscale-200 p-4 transition-all hover:border-primary-300">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 truncate">
                                        {!isDesktop && (
                                            <input
                                                type="radio"
                                                value={id}
                                                id={id}
                                                checked={addressId === id}
                                                name="address"
                                                onChange={(e) =>
                                                    handleSelectAddress(
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        )}
                                        <p className="font-semibold text-grayscale-950">
                                            {label}
                                        </p>
                                        {isDefault && (
                                            <span className="rounded-full bg-success-50 px-2 py-0.5 text-xs font-medium text-success-700">
                                                {t('default')}
                                            </span>
                                        )}
                                    </div>
                                    {addressId === id && (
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
                                                        setSelectedAddress(
                                                            address
                                                        )
                                                    },
                                                },
                                                {
                                                    title: (
                                                        <div className="flex items-center gap-1 text-error-600">
                                                            <Trash size={18} />
                                                            {t(
                                                                'address-delete'
                                                            )}
                                                        </div>
                                                    ),
                                                    action: () =>
                                                        setActionType('delete'),
                                                },
                                            ]}
                                        />
                                    )}
                                </div>

                                <div className="flex items-start gap-4">
                                    <Image
                                        src={getMapUrl(
                                            location?.latitude,
                                            location?.longitude
                                        )}
                                        alt={`${label} map`}
                                        width={addressId === id ? 128 : 80}
                                        height={addressId === id ? 128 : 80}
                                        className="hidden aspect-square rounded-lg object-cover lg:block"
                                    />

                                    <div className="flex flex-1 flex-col gap-2">
                                        <p className="font-medium text-grayscale-950">
                                            {additionalForAddress}
                                        </p>
                                        <div className="flex items-center gap-1 text-sm text-grayscale-700">
                                            <Location
                                                size={16}
                                                variant="Outline"
                                            />
                                            <span>{`${city?.name}, ${country?.name} ${postalCode}`}</span>
                                        </div>
                                        {addressId === id && (
                                            <>
                                                <div className="flex items-center gap-1 text-sm text-grayscale-700">
                                                    <User
                                                        size={16}
                                                        variant="Outline"
                                                    />
                                                    <span>{name}</span>
                                                </div>
                                                <div className="flex items-center gap-1 text-sm text-grayscale-700">
                                                    <CallCalling
                                                        size={16}
                                                        variant="Outline"
                                                    />
                                                    <span>{phone}</span>
                                                </div>
                                            </>
                                        )}
                                        <a
                                            href={`https://maps.google.com/?q=${location?.latitude},${location?.longitude}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline"
                                        >
                                            <Map size={16} />
                                            <span>{postalAddress}</span>
                                        </a>
                                    </div>
                                </div>

                                {addressId === id && deliveryDescription && (
                                    <div className="space-y-2 border-t pt-4 text-sm">
                                        <p className="font-medium text-grayscale-950">
                                            {t('delivery-instructions-title')}
                                        </p>
                                        <p className="text-grayscale-700">
                                            {deliveryDescription}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </label>
                    )
                })}
            </div>
        </>
    )
}

export default ChooseAnAddress
