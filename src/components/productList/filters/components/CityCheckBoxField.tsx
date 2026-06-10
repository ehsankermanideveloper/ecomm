import { useState, type FC } from 'react'
import { City } from '../types'
import { cn } from '@/lib/utils'
import { Checkbox as CheckboxInput } from '@/components/ui/checkbox'
import useFilterQuery from '@/hooks/useFilterQuery'
import { useTranslations } from 'next-intl'
import SearchFiledLocal from '@/components/form/SearchFiledLocal'

interface CityFiltersProps {
    cities: City[]
    value?: boolean
    className?: string
}

const CityFilters: FC<CityFiltersProps> = ({ cities, value, className }) => {
    const t = useTranslations()
    const [filter, setFilter] = useState<string>('')

    const { setCityFilter, clearCityFilter, isSelectedCity } =
        useFilterQuery()

    const handleOnChange = ({
        status,
        value,
    }: {
        value: string
        status: boolean
    }) => {
        if (status) setCityFilter(value)
        else clearCityFilter(value)
    }

    const options = cities.filter((item) =>
       item?.name?.toLowerCase()?.includes(filter?.toLowerCase())
    )

    return (
        <div className="flex w-full flex-col justify-start gap-2">
            {cities?.length > 6 && (
                <SearchFiledLocal
                    onChange={setFilter}
                    className="h-8"
                    placeholder={`${t('search')} ${t('city')}`}
                />
            )}
            <ul
                className={cn(
                    'flex max-h-96 w-full flex-col gap-4 overflow-x-auto lg:max-h-40',
                    className
                )}
            >
                {options?.map((city) => (
                    <li
                        key={city.id}
                        className="flex flex-row items-center justify-between text-sm font-normal text-[#46474a]"
                    >
                        <span className="flex flex-row items-center justify-start gap-2">
                            <CheckboxInput
                                checked={isSelectedCity(city?.id)}
                                className=""
                                onCheckedChange={(e) =>
                                    handleOnChange({
                                        status: e ? true : false,
                                        value: city?.id,
                                    })
                                }
                            />
                            {city?.name}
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
export default CityFilters
