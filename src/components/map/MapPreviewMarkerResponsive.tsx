'use client'

import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { AddressType } from '@/queries/addresses/addresses'
import { GoogleMap, Marker } from '@react-google-maps/api'
import { Map } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import ResponsiveModal from '../modals/responsive-modal'
import { Button } from '../ui/button'

type Props = {
    addressName?: string
    location: AddressType['location']
    address?: string
    className?: string
}

export default function MapPreviewMarkerResponsive({
    addressName,
    location,
    address,
    className,
}: Props) {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const t = useTranslations()
    const { isDesktop } = useResponsive()

    return (
        <>
            <Button
                type="button"
                variant="link"
                className={cn(
                    'flex items-start gap-1 text-wrap p-0 text-start text-sm font-medium text-primary-600 hover:underline',
                    className
                )}
                onClick={() => setIsOpen(true)}
            >
                <Map size="16" />
                {addressName}
            </Button>

            <ResponsiveModal
                open={isOpen}
                onClose={() => setIsOpen(false)}
                modalName={
                    isDesktop ? undefined : t('order-address-pin-on-map')
                }
                desktopWidth="max-w-[640px]"
                desktopHeight="max-h-[90vh]"
                className="w-full"
                contentClassName="flex flex-col h-full"
            >
                {({ handleClose }) => (
                    <MapPreviewMarkerModalContent
                        location={location}
                        address={address}
                        handleClose={handleClose}
                    />
                )}
            </ResponsiveModal>
        </>
    )
}

function MapPreviewMarkerModalContent({
    location,
    address,
    handleClose,
}: {
    location: AddressType['location']
    address?: string
    handleClose: () => void
}) {
    const { isDesktop } = useResponsive()
    const t = useTranslations()

    const position = {
        lat: location?.latitude as number,
        lng: location?.longitude as number,
    }

    return (
        <div
            className={cn(
                'relative w-full',
                !isDesktop && 'flex h-full flex-col'
            )}
        >
            {/* Desktop: Header with Icon only */}
            {isDesktop && (
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-50">
                    <div className="flex aspect-square w-7 items-center justify-center rounded-full bg-primary-100">
                        <Map size="20" className="text-primary-600" />
                    </div>
                </div>
            )}

            {/* Content */}
            <div
                className={cn(
                    'flex flex-col gap-4',
                    !isDesktop && 'flex-1 overflow-y-auto'
                )}
            >
                {/* Title - Desktop: below icon, Mobile: in drawer header */}
                {isDesktop && (
                    <h2 className="text-lg font-bold text-black">
                        {t('order-address-pin-on-map')}
                    </h2>
                )}

                {/* Description above map */}
                <p className="text-sm text-grayscale-700">
                    {t('map-pin-reference')}
                </p>

                {/* Address */}
                {address && (
                    <p className="text-sm font-medium text-grayscale-900">
                        {address}
                    </p>
                )}

                {/* Map - Responsive height */}
                <GoogleMap
                    mapContainerStyle={{
                        width: '100%',
                        height: isDesktop ? '350px' : 'calc(100vh - 280px)',
                    }}
                    center={position}
                    zoom={14}
                >
                    <Marker position={position} />
                </GoogleMap>

                {/* Description below map */}
                <p className="text-sm text-grayscale-700">
                    {t('order-delivery-map-description')}
                </p>
            </div>

            {/* Footer with Actions */}
            <div
                className={cn(
                    'flex gap-2 pt-4',
                    !isDesktop && 'border-t border-grayscale-100 px-6 py-4'
                )}
            >
                <Button
                    type="button"
                    variant="outline"
                    onClick={handleClose}
                    className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                >
                    {t('close')}
                </Button>
            </div>
        </div>
    )
}
