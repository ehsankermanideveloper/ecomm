import MapPreviewMarker from '@/components/map/MapPreviewMarker'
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
    Trash,
    User,
} from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import AddNewAddressModal from '../AddNewAddressModal'
import CustomModal from '@/components/modals/CustomModal'

const googleApiKey = process.env.NEXT_PUBLIC_GOOGLE_API_MAP

type Props = {
    addressId: string
    handleClose?: () => void
    address: AddressType
    type?: 'select' | 'preview'
}

export default function AddressCart({
    addressId,
    handleClose,
    address,
    type = 'select',
}: Props) {
    const locale = useLocale()
    const t = useTranslations()
    const { isDesktop } = useResponsive()

    const [activeType, setActionType] = useState<
        'edit' | 'delete' | undefined
    >()
    const [selectedAddress, setSelectedAddress] = useState<
        AddressType | undefined
    >()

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

    const isSelect = type === 'select' && addressId === id
    const isPreview = type === 'preview'

    const { deleteAddress, refetch: refetchAddress } = useAddresses()
    const { partialAddInfo, refetch: refetchCart } = useCartActions()

    const getMapUrl = useCallback(
        (latitude?: number, longitude?: number) =>
            `https://maps.googleapis.com/maps/api/staticmap?center=${latitude},${longitude}&zoom=15&size=150x150&maptype=roadmap&key=${googleApiKey}&markers=icon:${marker}%7C${latitude},${longitude}&language=${locale}`,
        [googleApiKey, locale]
    )

    const handleDelete = useCallback(() => {
        if (addressId)
            deleteAddress.mutateAsync(addressId).then(async (res) => {
                if (res?.success) {
                    setActionType(undefined)
                    await refetchAddress()
                    await refetchCart()
                } else {
                    setActionType(undefined)
                }

                toast[res?.success ? 'success' : 'error'](
                    res?.snackbar?.message
                )
            })
    }, [addressId])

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

    const DeleteModalContent = ({ onClose }: { onClose: () => void }) => {
        useEffect(() => {
            if (deleteAddress?.data?.success) onClose()
        }, [deleteAddress?.data?.success])
        return (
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
    }
    const EditAddressModal = ({ onClose }: { onClose: () => void }) => {
        return (
            <div className="h-full overflow-y-auto pb-60 lg:pb-0">
                <AddNewAddressModal
                    address={selectedAddress}
                    onClose={async () => {
                        onClose()
                        setActionType(undefined)
                        await refetchCart()
                    }}
                    className="px-4"
                />
            </div>
        )
    }

    const DeliveryDescription = () => (
        <div className="mt-auto min-h-16 space-y-2 border-t pt-4 text-sm">
            {deliveryDescription ? (
                <>
                    <p className="font-medium text-grayscale-950">
                        {t('delivery-instructions-title')}
                    </p>
                    <p className="text-grayscale-700">{deliveryDescription}</p>
                </>
            ) : (
                <Button
                    type="button"
                    variant="link"
                    className="p-0 text-primary-600 underline"
                    onClick={() => {
                        setActionType('edit')
                        setSelectedAddress(address)
                    }}
                >
                    {t('add-delivery-instructions')}
                </Button>
            )}
        </div>
    )

    const UserInfo = () => (
        <>
            <div className="flex items-center gap-1 text-sm text-grayscale-700">
                <User size={16} variant="Outline" />
                <span>{name}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-grayscale-700">
                <CallCalling size={16} variant="Outline" />
                <span>{phone}</span>
            </div>
        </>
    )

    const options = [
        {
            title: (
                <div className="flex items-center gap-1">
                    <Edit2 size={18} />
                    {t('Edit-Address')}
                </div>
            ),
            action: () => {
                setActionType('edit')
                setSelectedAddress(address)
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
    ]
    return (
        <>
            <Modal2
                trigger=""
                modalName=""
                open={!!activeType}
                onClose={async () => {
                    setActionType(undefined)
                }}
                component={(props) => (
                    <>
                        {activeType === 'edit' && (
                            <EditAddressModal
                                onClose={() => props.handleClose()}
                            />
                        )}
                        {activeType === 'delete' && (
                            <DeleteModalContent
                                onClose={() => props.handleClose()}
                            />
                        )}
                    </>
                )}
                className={cn(
                    'w-white z-[99] px-0',
                    activeType === 'delete' ? 'h-auto lg:max-w-[30rem]' : '',
                    activeType === 'edit'
                        ? 'h-[100vh] lg:h-fit max-w-[40rem]  lg:max-h-[92vh]'
                        : ''
                )}
            />

            <div
                className={cn(
                    'relative flex w-full flex-col gap-5 rounded-2xl border border-grayscale-200 p-4 transition-all hover:border-primary-600'
                )}
            >
                <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-2 truncate">
                        {type === 'select' && !isDesktop && (
                            <input
                                type="radio"
                                value={id}
                                id={id}
                                checked={addressId === id}
                                name="address"
                                onChange={(e) =>
                                    handleSelectAddress(e.target.value)
                                }
                            />
                        )}
                        <p className="font-semibold text-grayscale-950">
                            {label}
                        </p>
                        {isDefault && (
                            <span className="rounded-full bg-success-50 px-2 py-0.5 font-semibold text-success-700">
                                {t('default')}
                            </span>
                        )}
                    </div>
                    {isSelect && (
                        <OptionButton options={options} className="z-[90]" />
                    )}
                    {isPreview && (
                        <OptionButton options={options} className="z-[90]" />
                    )}
                </div>

                <div className="relative z-0 flex items-start gap-4">
                    <Image
                        src={getMapUrl(location?.latitude, location?.longitude)}
                        alt={`${label} map`}
                        width={isSelect ? 128 : isPreview ? 120 : 80}
                        height={isSelect ? 128 : isPreview ? 120 : 80}
                        className="hidden aspect-square rounded-lg object-cover lg:block"
                    />

                    <div className="flex flex-1 flex-col items-start gap-2">
                        <p className="font-medium text-grayscale-950">
                            {additionalForAddress}
                        </p>
                        <div className="flex items-center gap-1 text-sm text-grayscale-700">
                            <Location size={16} variant="Outline" />
                            <span>{`${city?.name}, ${country?.name} ${postalCode??''}`}</span>
                        </div>
                        {isSelect && <UserInfo />}
                        {isPreview && <UserInfo />}

                        <MapPreviewMarker
                            addressName={postalAddress}
                            location={location}
                        />
                    </div>
                </div>

                {isSelect && <DeliveryDescription />}
                {isPreview && <DeliveryDescription />}
            </div>
        </>
    )
}
