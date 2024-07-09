import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/SelectInput'
import type { FC } from 'react'

interface SortByProps {}

const SortBy: FC<SortByProps> = ({}) => {
    return (
        <div className="flex flex-row items-center justify-start gap-4 min-w-[270px]">
            <span className="text-base font-medium text-[#000]">Sort by:</span>
            <Select>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="select" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>select</SelectLabel>
                        <SelectItem value="Beast-Seller">
                            Best Seller
                        </SelectItem>
                        <SelectItem value="Best March">Best March</SelectItem>
                        <SelectItem value="Price Low">Price Low</SelectItem>
                        <SelectItem value="Price High">Price High</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    )
}
export default SortBy
