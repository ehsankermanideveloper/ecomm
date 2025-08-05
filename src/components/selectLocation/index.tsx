import type { FC } from 'react'
import { Button } from '../ui/button'
import SearchBox from './SearchBox'
import SelectLocationMap from '../map/SelectLocationMap'
import { Location } from '@/queries/addresses/addresses'

interface SelectLocationProps {
    location: Location
}

const SelectLocation: FC<SelectLocationProps> = ({ location }) => {
    return (
        <div className="relative flex h-full w-full flex-col justify-between gap-4 overflow-hidden bg-white">
            <div className="relative h-full w-full overflow-hidden rounded-s-2xl">
                <SearchBox className="absolute z-10 ms-[5%] mt-[1.875rem] w-[90%]" />
                <SelectLocationMap

                    initialViewPort={{...location,zoom:10} }
                    initialMarkers={[location]}
                />
            </div>

            <div className="hidden w-full flex-row items-center justify-between lg:flex">
                <span className="text-sm font-semibold text-[#515151]">
                    Your shipments will be sent to this location.
                </span>
                <Button className="h-12 rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg">
                    Confirm Location
                </Button>
            </div>
            <div className="absolute bottom-10 flex w-full flex-row justify-center px-10">
                <Button className="h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:hidden lg:h-fit lg:px-7 lg:py-4 lg:text-lg">
                    Confirm Location
                </Button>
            </div>
        </div>
    )
}
export default SelectLocation
