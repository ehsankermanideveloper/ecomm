import type { FC } from 'react'


import SearchBox from './SearchBox'
import { Button } from '@/components/ui/button'
import SelectLocationMap from '@/components/map/SelectLocationMap'

interface SelectLocationProps {}

const SelectLocation: FC<SelectLocationProps> = ({}) => {
    return (
        <div className="relative flex h-full w-full flex-col justify-between gap-4 overflow-hidden bg-white">
            <div className="relative h-full w-full overflow-hidden rounded-s-2xl">
                <SearchBox className="absolute z-10 ms-[5%] mt-[30px] w-[90%]" />
                <SelectLocationMap />
            </div>

            <div className="hidden flex-row w-full items-center justify-between lg:flex">
                <span className="text-sm font-semibold text-[#515151]">
                    Your shipments will be sent to this location.
                </span>
                <Button className="h-12 rounded-[12px] bg-[#3570DB] px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg">
                    Continue
                </Button>
                
            </div>
            <div className="absolute bottom-10 flex w-full flex-row justify-center px-10">
                <Button className="h-12 rounded-[12px] w-full bg-[#3570DB] px-3 py-5 text-base font-semibold text-[#fff] lg:hidden lg:h-fit lg:px-7 lg:py-4 lg:text-lg">
                    Continue
                </Button>
            </div>
        </div>
    )
}
export default SelectLocation
