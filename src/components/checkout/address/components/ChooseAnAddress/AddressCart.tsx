import MapPreviewMarker from '@/components/map/MapPreviewMarker'
import ConfirmModal from '@/components/modals/confirm-modal'
import ResponsiveModal from '@/components/modals/responsive-modal'
import OptionButton from '@/components/optionButton'
import { Button } from '@/components/ui/button'
import marker from '@/icons/marker.svg'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import { useCartActions } from '@/queries/cart/useCart'
import { CallCalling, Edit2, Location, Trash, User } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { useCallback, useState } from 'react'
import { toast } from 'react-toastify'
import AddNewAddressModal from '../AddNewAddressModal'

import ReceiverInfo from './ReciverInfo'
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
    const { cart } = useCartActions()

    const { deleteAddressFromCart, refetch: refetchAddress } = useAddresses()
    const { partialAddInfo, refetch: refetchCart } = useCartActions()

    const getMapUrl = useCallback(
        (latitude?: number, longitude?: number) =>
            `https://maps.googleapis.com/maps/api/staticmap?center=${latitude},${longitude}&zoom=15&size=150x150&maptype=roadmap&key=${googleApiKey}&markers=icon:${marker}%7C${latitude},${longitude}&language=${locale}`,
        [locale]
    )

    const handleDelete = useCallback(
        (onClose?: () => void) => {
            if (addressId && cart?.id)
                deleteAddressFromCart
                    .mutateAsync({ addressId, cartId: cart?.id })
                    .then(async (res) => {
                        if (res?.success) {
                            setActionType(undefined)
                            onClose?.()
                            await refetchAddress()
                            await refetchCart()
                        } else {
                            setActionType(undefined)
                        }

                        toast[res?.success ? 'success' : 'error'](
                            res?.snackbar?.message
                        )
                    })
        },
        [addressId, deleteAddressFromCart, refetchAddress, refetchCart]
    )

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
            <ConfirmModal
                open={activeType === 'delete'}
                onOpenChange={(open) => {
                    if (!open) {
                        setActionType(undefined)
                    }
                }}
                icon={
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-error-50 text-error-600">
                        <Trash
                            size={20}
                            className="h-9 w-9 rounded-full bg-error-100 p-1.5"
                        />
                    </div>
                }
                title={t('address-delete')}
                description={t('address-delete-massage')}
                cancelText={t('cancel')}
                confirmText={
                    deleteAddressFromCart.isPending
                        ? t('deleting')
                        : t('address-delete')
                }
                isConfirming={deleteAddressFromCart.isPending}
                onConfirm={() =>
                    handleDelete(() => {
                        setActionType(undefined)
                    })
                }
                className={cn('z-[99] max-h-[80vh] overflow-y-auto')}
            />
            <ResponsiveModal
                open={activeType === 'edit'}
                onClose={() => {
                    setActionType(undefined)
                }}
                modalName={isDesktop ? undefined : t('address-update')}
                desktopWidth="max-w-[40rem]"
                desktopHeight="max-h-[92vh]"
                mobileBodyScroll
                className="z-[99]"
                contentClassName="flex flex-col h-full"
            >
                {(props) => (
                    <AddNewAddressModal
                        address={selectedAddress}
                        onClose={async () => {
                            props.handleClose()
                            setActionType(undefined)
                            await refetchCart()
                        }}
                        className={cn('h-full', isDesktop ? 'px-4' : 'px-0')}
                    />
                )}
            </ResponsiveModal>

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
                        loading="lazy"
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
                            <span>{`${city?.name}, ${country?.name} ${postalCode ?? ''}`}</span>
                        </div>
                        {isSelect && <UserInfo />}
                        {isPreview && <UserInfo />}

                        <MapPreviewMarker
                            addressName={postalAddress}
                            location={location}
                        />
                    </div>
                </div>

                {isSelect && <ReceiverInfo />}

                {/* {isSelect && <DeliveryDescription />} */}
                {isPreview && <DeliveryDescription />}
            </div>
        </>
    )
}
