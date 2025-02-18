import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/SelectInput'
import { SortOptionItem } from '@/queries/productList/getProductList'
import type { FC } from 'react'

interface SortByProps {
    sortOptions: SortOptionItem[]
}

const SortBy: FC<SortByProps> = ({ sortOptions }) => {
    return (
        <div className="flex min-w-[16.875rem] flex-row items-center justify-start gap-4">
            <span className="text-base font-medium text-[#000]">Sort by:</span>
            <Select>
                <SelectTrigger className="w-[11.25rem]">
                    <SelectValue placeholder="select" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>select</SelectLabel>
                        {sortOptions?.map((item) => (
                            <SelectItem value={String(item?.id)}>
                                {item?.name}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    )
}
export default SortBy
