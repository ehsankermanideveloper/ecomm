import SearchFiledLocal from '@/components/form/SearchFiledLocal'
import { Checkbox as CheckboxInput } from '@/components/ui/checkbox'
import useFilterQuery from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import { AttributesType } from '@/queries/productList/getProductList'
import { useTranslations } from 'next-intl'
import { useState, type FC } from 'react'

interface ColorProps {
    data: AttributesType
    className?: string
    fieldName: string
}

const Color: FC<ColorProps> = ({ data, className, fieldName }) => {
    const t = useTranslations()
    const [filter, setFilter] = useState<string>('')
    const { addAttributeFilter, clearAttributeFilter, isSelectedAttribute } =
        useFilterQuery()
    const handleOnChange = ({
        status,
        value,
    }: {
        status: boolean
        value: string
    }) => {
        if (status) addAttributeFilter({ f: fieldName, v: value })
        else clearAttributeFilter({ f: fieldName, v: value })
    }

    const options = data?.options?.filter((item) =>
       item?.name?.toLowerCase()?.includes(filter?.toLowerCase())
    )

    return (
        <div className="flex w-full flex-col justify-start gap-0">
            {data?.options?.length > 6 && (
                <SearchFiledLocal
                    onChange={setFilter}
                    className="h-8"
                    placeholder={`${t('search')} ${data?.name}`}
                />
            )}
            <ul
                className={cn(
                    'flex max-h-40 w-full flex-col gap-2 overflow-x-auto',
                    className
                )}
            >
                {options?.map((option) => (
                    <li
                        key={option?.id}
                        className="flex flex-row items-center justify-between gap-4 text-sm font-normal text-[#46474a]"
                    >
                        <span className="flex flex-row items-center justify-start gap-2">
                            <CheckboxInput
                                checked={isSelectedAttribute({
                                    f: fieldName,
                                    v: option?.value,
                                })}
                                className=""
                                onCheckedChange={(e) =>
                                    handleOnChange({
                                        status: e ? true : false,
                                        value: option?.value,
                                    })
                                }
                            />
                            {option.name}
                        </span>
                        <span
                            className={`h-4 w-4 rounded-full`}
                            style={{ backgroundColor: option?.value }}
                        />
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
export default Color
