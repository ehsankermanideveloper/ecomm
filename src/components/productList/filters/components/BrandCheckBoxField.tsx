import type { FC } from 'react'
import { Brand } from '../types'
import { cn } from '@/lib/utils'
import { Checkbox as CheckboxInput } from '@/components/ui/checkbox'
import useFilterQuery from '@/hooks/useFilterQuery'

interface BrandFiltersProps {
    brands: Brand[]
    value?: boolean
    className?: string
}

const BrandFilters: FC<BrandFiltersProps> = ({ brands, value, className }) => {
    const { setBrandFilter, clearBrandFilter, isSelectedBrand } =
        useFilterQuery()

    const handleOnChange = ({
        status,
        value,
    }: {
        value: string
        status: boolean
    }) => {
        if (status) setBrandFilter(value)
        else clearBrandFilter(value)
    }

    return (
        <ul className={cn('flex flex-col gap-6', className)}>
            {brands.map((brand) => (
                <li
                    key={brand.id}
                    className="flex flex-row items-center justify-between text-sm font-normal text-[#46474a]"
                >
                    <span className="flex flex-row items-center justify-start gap-2">
                        <CheckboxInput
                            checked={isSelectedBrand(brand.value)}
                            className=""
                            onCheckedChange={(e) =>
                                handleOnChange({
                                    status: e ? true : false,
                                    value: brand.value,
                                })
                            }
                        />
                        {brand.title}
                    </span>
                    {/* <span>120</span> */}
                </li>
            ))}
        </ul>
    )
}
export default BrandFilters
