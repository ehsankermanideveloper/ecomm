import { Button } from '@/components/ui/button'
import useMapReverseGeocode from '@/queries/addresses/useMapReverseGeocode'
import { Gps } from 'iconsax-react'
import React, { useCallback } from 'react'

type Props = {
    className?: string
    onChangeValue?: (value: string) => void
}

export default function GPSbutton({ className, onChangeValue }: Props) {
    const { mutateAsync } = useMapReverseGeocode()

    const handleClick = useCallback(() => {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    mutateAsync({
                        lat: position.coords.latitude,
                        long: position.coords.longitude,
                    }).then((res) => {
                        if (onChangeValue && res?.result?.address)
                            onChangeValue(res?.result?.address)
                    })
                },
                (error) => {
                    console.error('Error getting location:', error.message)
                }
            )
        } else {
            console.log('Geolocation is not supported by this browser.')
        }
    }, ['geolocation'])
    return (
        <Button
            type="button"
            variant={'ghost'}
            onClick={handleClick}
            className={className}
        >
            <Gps variant="Outline" size={16} />
        </Button>
    )
}
