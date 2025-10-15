import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { useTranslations } from 'next-intl'
import React from 'react'

interface ShowPropertiesProps {
    productSSR?: GetProductBySlugResult
}
export default function ShowProperties({ productSSR }: ShowPropertiesProps) {
    const { suggestedInstance } = useProductData()
    const t = useTranslations()
    const fieldsValue =
        suggestedInstance?.fieldsValue ??
        productSSR?.suggestedProductInstances?.[0]?.fieldsValue

    const handleClick = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault()
        document
            .getElementById(id)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        history.replaceState(null, '', `#${id}`)
    }

    if (fieldsValue?.length > 0)
        return (
            <div className="flex flex-col justify-start gap-2">
                <section className="flex w-full flex-row items-center justify-between text-base">
                    <span>{t('Features')}</span>
                    {fieldsValue?.length > 4 && (
                        <Button
                            onClick={handleClick('Properties')}
                            className="rounded-lg border-grayscale-300 text-base text-grayscale-950"
                            variant={'outline'}
                        >
                            {t('All_Features')}{' '}
                        </Button>
                    )}
                </section>
                <ul className="grid w-full grid-cols-2 text-wrap rounded-lg border border-grayscale-300 p-4">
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
                                ).length == 0
                        )
                        ?.slice(0, 4)
                        ?.map(({ id, field, type, options }, index) => (
                            <li
                                className={cn(
                                    'flex flex-col items-start justify-start gap-2 capitalize',
                                    index > 1 &&
                                        'mt-2 border-t border-grayscale-300 pt-2'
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
                                                (item) =>
                                                    item?.name ?? item?.value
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
            </div>
        )
}
