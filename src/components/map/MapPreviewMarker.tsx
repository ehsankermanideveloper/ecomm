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
    className?: string
}

export default function MapPreviewMarker({
    addressName,
    location,
    className,
}: Props) {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const t = useTranslations()
    const { isDesktop } = useResponsive()

    return (
        <ResponsiveModal
            open={isOpen}
            onClose={() => setIsOpen(false)}
            trigger={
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
            }
            modalName={isDesktop ? undefined : t('address-pin-map')}
            desktopWidth="max-w-[640px]"
            desktopHeight="max-h-[90vh]"
            className="w-full"
            contentClassName="flex h-full flex-col"
        >
            {({ handleClose }) => (
                <MapPreviewMarkerModal
                    location={location}
                    handleClose={handleClose}
                />
            )}
        </ResponsiveModal>
    )
}

const MapPreviewMarkerModal = ({
    location,
    handleClose,
}: {
    location: AddressType['location']
    handleClose: () => void
}) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()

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
            {isDesktop && (
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-50">
                    <div className="flex aspect-square w-7 items-center justify-center rounded-full bg-primary-100">
                        <Map size="20" className="text-primary-600" />
                    </div>
                </div>
            )}
            <div
                className={cn(
                    'flex flex-col gap-4',
                    !isDesktop && 'flex-1 overflow-y-auto'
                )}
            >
                {isDesktop && (
                    <h2 className="text-lg font-bold text-black">
                        {t('address-pin-map')}
                    </h2>
                )}
                <GoogleMap
                    mapContainerStyle={{
                        width: '100%',
                        height: isDesktop ? '500px' : 'calc(100vh - 220px)',
                    }}
                    center={position}
                    zoom={14}
                >
                    <Marker position={position} />
                </GoogleMap>

                <p className="text-sm font-semibold text-grayscale-700">
                    {t('address-shipment')}
                </p>
            </div>
            <div
                className={cn(
                    'flex gap-2 pt-4',
                    !isDesktop && 'border-t border-grayscale-100 px-6 py-4'
                )}
            >
                <Button
                    type="button"
                    variant="outline"
                    className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                    onClick={handleClose}
                >
                    {t('close')}
                </Button>
            </div>
        </div>
    )
}
