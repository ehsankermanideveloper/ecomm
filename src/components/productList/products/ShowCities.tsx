'use client'

import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import type { Cities } from '@/queries/productList/getProductList'
import { cn } from '@/lib/utils'
import useSelectedCity from '@/feature/customerCity/hooks/useSelectedCity'

export interface ShowCitiesProps {
    cities: Cities[]
    activeStoreCount: number
    storeName?: string
    className?: string
}

const ShowCities: FC<ShowCitiesProps> = ({
    cities,
    storeName,
    className,
    activeStoreCount,
}) => {
    const t = useTranslations()
    const { city } = useSelectedCity()

    const firstCityName = cities[0]?.name ?? ''
    const otherCount = cities.length - 1

    const citiesDisplay =
        otherCount === 0
            ? firstCityName
            : `${firstCityName} ${t('and')} ${otherCount} ${t('otherCitiesLabel')}`

    if (activeStoreCount && activeStoreCount > 1)
        return (
            <div
                className={cn(
                    'flex flex-wrap items-baseline gap-2 text-sm font-medium',
                    className
                )}
            >
                <span className="text-grayscale-950">{t('stuck-on')}:</span>
                <span className="font-medium text-error-600">
                    {activeStoreCount}
                    {t.rich('city')}
                </span>
            </div>
        )
    if (!cities?.length) return null
    return (
        <div
            className={cn(
                'flex flex-wrap items-baseline gap-2 text-sm',
                className
            )}
        >
            <span className="font-medium text-grayscale-700">
                {city?.id === cities[0]?.id || cities?.length === 1 ? (
                    <span className="text-xs text-error-600">
                        <span className="text-grayscale-950">
                            {t('stuck-on')}:
                        </span>
                        {t.rich('store-in-city', {
                            store: () => (
                                <span className="cursor-pointer">
                                    {storeName}
                                </span>
                            ),
                            city: () => (
                                <span className="cursor-pointer">
                                    {citiesDisplay}
                                </span>
                            ),
                        })}
                    </span>
                ) : (
                    t.rich('stuck-on-stores', {
                        count: () => <span>{cities?.length}</span>,
                    })
                )}
            </span>
        </div>
    )
}

export default ShowCities
