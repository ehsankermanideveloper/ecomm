'use client'

import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import type { Cities } from '@/queries/productList/getProductList'
import { cn } from '@/lib/utils'
import useSelectedCity from '@/feature/customerCity/hooks/useSelectedCity'

export interface ShowCitiesProps {
    cities: Cities[]
    activeStoreCount?: number
    storeName?: string
    className?: string
}

const ShowCities: FC<ShowCitiesProps> = ({
    cities,
    activeStoreCount,
    storeName,
    className,
}) => {
    const t = useTranslations()
    const { city } = useSelectedCity()

    // console.log({ cities })

    if (!cities?.length) return null

    const firstCityName = cities[0]?.name ?? ''
    const otherCount = cities.length - 1
    const Text = () => {
        if (activeStoreCount === 1) return storeName + cities[0]?.name
        else if (activeStoreCount && activeStoreCount > 1)
            return (
                t('stuck-on-stores', { count: activeStoreCount }) +
                ' ' +
                cities[0]?.name
            )
    }

    const citiesDisplay =
        otherCount === 0
            ? firstCityName
            : `${firstCityName} ${t('and')} ${otherCount} ${t('otherCitiesLabel')}`

    return (
        <div
            className={cn(
                'flex flex-wrap items-baseline gap-1 text-sm',
                className
            )}
        >
            <span className="font-medium text-grayscale-700">
                {city?.id === cities[0]?.id || cities?.length === 1 ? (
                    <span className="text-error-600 text-xs">
                        <span className="text-grayscale-950">
                            {t('stuck-on')}{' '}
                        </span>
                        {t.rich('store-in-city', {
                            store: () => (
                                <span className="cursor-pointer ">
                                    {storeName}
                                </span>
                            ),
                            city: () => (
                                <span className="cursor-pointer ">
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
