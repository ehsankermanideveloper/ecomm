'use client'

import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import type { Cities } from '@/queries/productList/getProductList'
import { cn } from '@/lib/utils'

export interface ShowCitiesProps {
    cities: Cities[]
    className?: string
}

const ShowCities: FC<ShowCitiesProps> = ({ cities, className }) => {
    const t = useTranslations()

    if (!cities?.length) return null

    const firstCityName = cities[0]?.name ?? ''
    const otherCount = cities.length - 1

    const citiesDisplay =
        otherCount === 0
            ? firstCityName
            : `${firstCityName} & ${otherCount} ${t('otherCitiesLabel')}`

    return (
        <div
            className={cn(
                'flex flex-wrap items-baseline gap-1 text-sm',
                className
            )}
        >
            <span className="font-medium text-grayscale-700">
                {t.rich('store-in-city', {
                    city: () => (
                        <span className="cursor-pointer font-medium text-error-600 underline decoration-error-600 underline-offset-2">
                            {citiesDisplay}
                        </span>
                    ),
                })}
            </span>
        </div>
    )
}

export default ShowCities
