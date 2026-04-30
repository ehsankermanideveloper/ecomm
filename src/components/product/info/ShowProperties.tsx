import { cn } from '@/lib/utils'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { useTranslations } from 'next-intl'
import React from 'react'

interface ShowPropertiesProps {
    productSSR: GetProductBySlugResult
}
export default function ShowProperties({ productSSR }: ShowPropertiesProps) {
    const { suggestedInstance } = useProductData()
    const t = useTranslations()
    const fieldsValue =
        suggestedInstance?.fieldsValue ??
        productSSR?.suggestedProductInstances?.[0]?.fieldsValue


   

    if (fieldsValue?.length > 0)
        return (
            <div className="flex flex-col justify-start gap-3">
                <section className="flex w-full flex-row items-center justify-between">
                    <span className="text-base font-bold text-grayscale-950">
                        {t('Features')}
                    </span>
                </section>

                <ul className="grid w-full grid-cols-2 gap-4">
                    {fieldsValue
                        ?.filter(
                            (item) =>
                                item?.options?.filter(
                                    (option) =>
                                        ['ندارد', 'خیر'].includes(
                                            option?.name?.trim()
                                        ) ||
                                        ['ندارد', 'خیر'].includes(
                                            option?.value.trim()
                                        )
                                ).length == 0 &&
                                item?.field?.affectPrice !== true
                        )
                        ?.slice(0, 4)
                        ?.map(({ id, field, type, options }) => (
                            <li
                                className={cn(
                                    'col-span-1 flex flex-col gap-2 rounded-lg bg-primary-50 px-4 py-2 capitalize'
                                )}
                                key={`specification-item-${id}`}
                            >
                                <span className="text-sm font-normal text-grayscale-700 md:text-base">
                                    {field?.name}
                                </span>

                                {(type === 'select' ||
                                    type === 'text' ||
                                    type === 'multi_select') && (
                                    <span className="text-wrap text-sm font-semibold text-grayscale-950 md:text-base">
                                        {options
                                            ?.map(
                                                (item) =>
                                                    item?.name ?? item?.value
                                            )
                                            .join(', ')}
                                    </span>
                                )}

                                {type === 'color' &&
                                    options?.map((item) => (
                                        <div
                                            className="flex items-center gap-2"
                                            key={item?.name}
                                        >
                                            <span className="text-sm font-semibold text-gray-950">
                                                {item?.name}
                                            </span>
                                            <div
                                                className="size-4 rounded-full md:size-5"
                                                style={{
                                                    backgroundColor:
                                                        item?.value,
                                                }}
                                            />
                                        </div>
                                    ))}
                            </li>
                        ))}
                </ul>
            </div>
        )
}
