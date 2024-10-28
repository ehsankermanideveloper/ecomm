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
            <div className="relative h-full w-full overflow-hidden rounded-s-2xl">
                <SearchBox className="absolute z-10 ms-[5%] mt-[1.875rem] w-[90%]" />
                <SelectLocationMap
                initialViewPort={{...defaultLocation,zoom:15}}
                onSelectLocation={setLocation}  />
            </div>

            <div className="hidden w-full flex-row items-center justify-between lg:flex">
                <span className="text-sm font-semibold text-[#515151]">
                    Your shipments will be sent to this location.
                </span>
                <Button
                    onClick={handleContinue}
                    className="h-12 rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
                >
                    Continue
                </Button>
            </div>
            <div className="absolute bottom-10 flex w-full flex-row justify-center px-10">
                <Button
                    disabled={getAddressWithLocation?.isPending}
                    onClick={handleContinue}
                    className="h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:hidden lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
                >
                    Continue
                </Button>
            </div>
        </div>
    )
}
export default SelectLocation
