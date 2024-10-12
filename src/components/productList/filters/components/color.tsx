import { Checkbox as CheckboxInput } from '@/components/ui/checkbox'
import useFilterQuery from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import { AttributesType } from '@/queries/productList/getProductList'
import type { FC } from 'react'

interface colorProps {
    data: AttributesType
    className?: string
    fieldName: string
}

const color: FC<colorProps> = ({ data, className, fieldName }) => {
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

    console.log({ data, fieldName })
    return (
        <ul className={cn('flex flex-col gap-6', className)}>
            {data.options.map((option) => (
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
        </ul>
    )
}
export default color
