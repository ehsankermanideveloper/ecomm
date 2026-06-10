import { useState, type FC } from 'react'
import { City } from '../types'
import { cn } from '@/lib/utils'
import { Checkbox as CheckboxInput } from '@/components/ui/checkbox'
import useFilterQuery from '@/hooks/useFilterQuery'
import { useTranslations } from 'next-intl'
import SearchFiledLocal from '@/components/form/SearchFiledLocal'

interface CategoryFiltersProps {
    categories: City[]
    value?: boolean
    className?: string
}

const CategoryFilters: FC<CategoryFiltersProps> = ({
    categories,
    value,
    className,
}) => {
    const t = useTranslations()
    const [filter, setFilter] = useState<string>('')

    const { setCategoryFilter, clearCategoryFilter, isSelectedCategory } =
        useFilterQuery()

    const handleOnChange = ({
        status,
        value,
    }: {
        value: string
        status: boolean
    }) => {
        if (status) setCategoryFilter(value)
        else clearCategoryFilter(value)
    }

    const options = categories.filter((item) =>
       item?.name?.toLowerCase()?.includes(filter?.toLowerCase())
    )

    return (
        <div className="flex w-full flex-col justify-start gap-2">
            {categories?.length > 6 && (
                <SearchFiledLocal
                    onChange={setFilter}
                    className="h-8"
                    placeholder={`${t('search')} ${t('category')}`}
                />
            )}
            <ul
                className={cn(
                    'flex max-h-96 w-full flex-col gap-4 overflow-x-auto lg:max-h-40',
                    className
                )}
            >
                {options?.map((category) => (
                    <li
                        key={category.id}
                        className="flex flex-row items-center justify-between text-sm font-normal text-[#46474a]"
                    >
                        <span className="flex flex-row items-center justify-start gap-2">
                            <CheckboxInput
                                checked={isSelectedCategory(category?.id)}
                                className=""
                                onCheckedChange={(e) => {
                                    handleOnChange({
                                        status: e ? true : false,
                                        value: category?.id,
                                    })
                                }}
                            />
                            {category?.name}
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
export default CategoryFilters
