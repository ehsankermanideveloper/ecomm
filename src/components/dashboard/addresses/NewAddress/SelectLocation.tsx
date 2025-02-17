'use client'

import { useEffect, useState, type FC } from 'react'

import SelectLocationMap from '@/components/map/SelectLocationMap'
import { Button } from '@/components/ui/button'
import useLoading from '@/hooks/useLoading'
import {
    GetAddressWithLocationType,
    Location,
    useAddresses,
} from '@/queries/addresses/addresses'
import SearchBox from './SearchBox'
import { useTranslations } from 'next-intl'

interface SelectLocationProps {
    location?: Location
    isNew?: boolean
    onSelectLocation?: ({
        address,
        location,
    }: {
        location: Location
        address: GetAddressWithLocationType
    }) => void
}

const heratLocation = {
    latitude: 34.352865,
    longitude: 62.20402869999999,
}

const SelectLocation: FC<SelectLocationProps> = ({
    onSelectLocation = () => {},
    location: defaultLocation,
    isNew,
}) => {
    const t = useTranslations()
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
        if (
            onSelectLocation &&
            getAddressWithLocation?.isSuccess &&
            location &&
            getAddressWithLocation?.data?.result
        )
            onSelectLocation({
                location,
                address: getAddressWithLocation?.data?.result,
            })
    }, [getAddressWithLocation?.data])

    useEffect(() => {
        setLocation(defaultLocation)
    }, [defaultLocation])

    return (
        <div className=" flex w-full flex-col justify-between gap-4 overflow-hidden bg-white relative h-full">
            <span className="text-xl font-bold lg:text-2xl">
                {isNew ? t('New-Address') : t('Edit-Address')}
            </span>
            <div className="flex flex-1 flex-col rounded-2xl border p-4">
                <div className="relative w-full flex-1 overflow-hidden rounded-2xl">
                    <SearchBox
                    placeholder={t('address-search-placeholder')}
                        className="lg:absolute z-10 mx-6 mt-6"
                        callbackLocation={(item) => {
                            setLocation({
                                latitude: item?.lat,
                                longitude: item?.lng,
                            })
                        }}
                    />
                    <SelectLocationMap
                        initialViewPort={{
                            zoom: 5,
                            latitude: location?.latitude!,
                            longitude: location?.longitude!,
                        }}
                        onSelectLocation={setLocation}
                    />
                </div>
                <p className="pt-4 text-sm font-semibold text-[#515151] hidden lg:block">
                    {t('address-shipment')}
                </p>
            </div>

            <div className="hidden w-full flex-row items-center justify-between lg:flex">
                <Button
                    onClick={handleContinue}
                    className="rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:text-lg"
                >
                    {t('continue')}
                </Button>
            </div>
            <div className="absolute bottom-10 flex w-full flex-row justify-center px-10">
                <Button
                    disabled={getAddressWithLocation?.isPending}
                    onClick={handleContinue}
                    className="w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:hidden lg:h-fit lg:px-7 lg:text-lg"
                >
                    {t('continue')}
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
