import { FieldsValueProduct } from '@/components/product/type'
import { cn } from '@/lib/utils'
import { CartItem } from '@/redux/cart/cartSlice'
import { useTranslations } from 'next-intl'
import React from 'react'

interface ShowPropertiesProps {
    fieldsValue?: FieldsValueProduct[]
}
export default function ShowItemProperties({
    fieldsValue = [],
}: ShowPropertiesProps) {
    const t = useTranslations()

    if (fieldsValue?.length > 0)
        return (
            <ul className="flex flex-col justify-start gap-4 text-xs md:flex-row lg:items-center">
                {fieldsValue
                    ?.filter((item) => item?.field?.affectPrice)
                    ?.slice(0, 4)
                    ?.map(({ id, field, type, options }, index) => (
                        <li
                            className={cn(
                                'flex flex-row items-center justify-start gap-0 capitalize'
                            )}
                            key={`specification-item-${id}`}
                        >
                            <span className="font-normal text-grayscale-600">
                                {field?.name}
                            </span>

                            <span className="ms-1 text-wrap font-semibold">
                                {(type === 'select' ||
                                    type === 'text' ||
                                    type === 'multi_select') &&
                                    options
                                        ?.map(
                                            (item) => item?.name ?? item?.value
                                        )
                                        .join(', ')}
                            </span>

                            {type === 'color' &&
                                options?.map((item) => (
                                    <div
                                        key={item?.name}
                                        className="h-5 w-5 rounded-full"
                                        style={{
                                            backgroundColor: item?.value,
                                        }}
                                    />
                                ))}
                        </li>
                    ))}
            </ul>
        )
}
