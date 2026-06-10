import { useId, useState, type FC } from 'react'
import { Brand } from '../types'
import { cn } from '@/lib/utils'
import { Checkbox as CheckboxInput } from '@/components/ui/checkbox'
import useFilterQuery from '@/hooks/useFilterQuery'
import { useTranslations } from 'next-intl'
import SearchFiledLocal from '@/components/form/SearchFiledLocal'

interface BrandFiltersProps {
    brands: Brand[]
    value?: boolean
    className?: string
}

const BrandFilters: FC<BrandFiltersProps> = ({ brands, value, className }) => {
    const t = useTranslations()
    const id = useId().replaceAll(':', '')
    const [filter, setFilter] = useState<string>('')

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

    const options = brands?.filter((item) =>
        item?.name?.toLowerCase()?.includes(filter?.toLowerCase())
    )

    return (
        <div className="flex w-full flex-col justify-start gap-2">
            {brands?.length > 6 && (
                <SearchFiledLocal
                    onChange={setFilter}
                    className="h-8"
                    placeholder={`${t('search')} ${t('brand')}`}
                />
            )}
            <ul
                className={cn(
                    'flex max-h-96 w-full flex-col gap-4 overflow-x-auto lg:max-h-40',
                    className
                )}
            >
                {options?.map((brand, index) => (
                    <li
                        key={`${id}-${index}`}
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
                {options?.length === 0 && (
                    <span className="min-h-20 text-gray-400">
                        {t('No-item-found')}
                    </span>
                )}
            </ul>
        </div>
    )
}
export default BrandFilters
