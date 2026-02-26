'use client'

import { AddressType } from '@/queries/addresses/addresses'
import { GoogleMap, Marker } from '@react-google-maps/api'
import { Map } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { Dispatch, SetStateAction, useState } from 'react'
import Modal2 from '../modals/modal2'
import { Button } from '../ui/button'
import { cn } from '@/lib/utils'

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

    return (
        <Modal2
            open={isOpen}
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
            component={
                <MapPreviewMarkerModal
                    location={location}
                    setIsOpen={setIsOpen}
                />
            }
            className="max-w-[640px] px-0"
        />
    )
}

const MapPreviewMarkerModal = ({
    location,
    setIsOpen,
}: {
    location: AddressType['location']
    setIsOpen?: Dispatch<SetStateAction<boolean>>
}) => {
    const t = useTranslations()

    const position = {
        lat: location?.latitude as number,
        lng: location?.longitude as number,
    }

    return (
        <>
            <div
                className={cn(
                    '-mt-6 ms-6 flex aspect-square w-12 items-center justify-center self-start rounded-full border-8 border-primary-50 bg-primary-200 text-primary-600'
                )}
            >
                <Map size="20" />
            </div>
            <div className="relative flex h-full w-full flex-col items-start gap-6 overflow-y-auto px-6">
                <div>
                    <p className="text-lg font-semibold text-grayscale-950">
                        {t('address-pin-map')}
                    </p>
                    {/* <p className="text-sm font-medium text-grayscale-700">
                        {t('map-pin-reference')}
                    </p> */}
                </div>

                {/* <p className="text-base font-normal text-grayscale-950">
                    {location?.address?.address}
                </p> */}

                <GoogleMap
                    mapContainerStyle={{ width: '100%', height: '500px' }}
                    center={position}
                    zoom={14}
                >
                    <Marker position={position} />
                </GoogleMap>

                <p className="text-sm font-semibold text-grayscale-700">
                    {t('address-shipment')}
                </p>
            </div>
            <Button
                type="button"
                variant="outline"
                className="ms-6 self-start rounded-lg px-4 py-2.5"
                onClick={() => setIsOpen?.(false)}
            >
                {t('close')}
            </Button>
        </>
    )
}
