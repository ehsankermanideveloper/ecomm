'use client'

import { useEffect, useState, type FC } from 'react'

import SelectLocationMap from '@/components/map/SelectLocationMap'
import { Button } from '@/components/ui/button'
import { Location, useAddresses } from '@/queries/addresses/addresses'
import SearchBox from './SearchBox'
import Loading from '@/components/loading/Loading'
import useLoading from '@/hooks/useLoading'

interface SelectLocationProps {
    location?: Location
    onSelectLocation?: ({
        address,
        location,
    }: {
        location: Location
        address: string
    }) => void
}

const SelectLocation: FC<SelectLocationProps> = ({
    onSelectLocation,
    location: defaultLocation,
}) => {
    const [location, setLocation] = useState<Location>()
    const { setLoading } = useLoading()
    const { getAddressWithLocation } = useAddresses()
    const handleContinue = async () => {
        if (location) {
            getAddressWithLocation.mutate(location)
        }
    }

    useEffect(() => {
        setLoading(getAddressWithLocation.isPending)
    }, [getAddressWithLocation?.isPending])

    useEffect(() => {
        if (onSelectLocation && getAddressWithLocation?.isSuccess && location)
            onSelectLocation({
                location,
                address: getAddressWithLocation?.data?.result,
            })
    }, [getAddressWithLocation?.data])

    return (
        <div className="relative flex h-full w-full flex-col justify-between gap-4 overflow-hidden bg-white">
            <div className="flex flex-1 flex-col rounded-2xl border p-4">
                <div className="relative w-full flex-1 overflow-hidden rounded-2xl">
                    <SearchBox
                        className="absolute z-10 mx-6 mt-6"
                        callbackLocation={(item) => {
                            console.log({ item })
                        }}
                    />
                    <SelectLocationMap
                        initialViewPort={{
                            ...defaultLocation,
                            zoom: 15,
                            latitude: defaultLocation?.latitude || 0,
                            longitude: defaultLocation?.longitude || 0,
                        }}
                        onSelectLocation={setLocation}
                    />
                </div>
                <p className="pt-4 text-sm font-semibold text-[#515151]">
                    Your shipments will be sent to this location.
                </p>
            </div>

            <div className="hidden w-full flex-row items-center justify-between lg:flex">
                <Button
                    onClick={handleContinue}
                    className="rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:text-lg"
                >
                    Continue
                </Button>
            </div>
            <div className="absolute bottom-10 flex w-full flex-row justify-center px-10">
                <Button
                    disabled={getAddressWithLocation?.isPending}
                    onClick={handleContinue}
                    className="w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:hidden lg:h-fit lg:px-7 lg:text-lg"
                >
                    Continue
                </Button>
            </div>
            <style>
                {`
                    .mapboxgl-control-container{
                    display:none;
                    }
                    .mapboxgl-canvas{
                    width:100% !important;
                    height:100% !important;
                    }
                `}
            </style>
        </div>
    )
}
export default SelectLocation
