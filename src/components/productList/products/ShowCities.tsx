'use client'

import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import type { Cities } from '@/queries/productList/getProductList'
import { cn } from '@/lib/utils'
import useSelectedCity from '@/feature/customerCity/hooks/useSelectedCity'

export interface ShowCitiesProps {
    cities: Cities[]
    className?: string
}

const ShowCities: FC<ShowCitiesProps> = ({ cities, className }) => {
    const t = useTranslations()
    const { city } = useSelectedCity()

    if (!cities?.length) return null

    const firstCityName = cities[0]?.name ?? ''
    const otherCount = cities.length - 1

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
                {city?.id === cities[0]?.id || cities?.length === 1
                    ? t.rich('store-in-city', {
                          city: () => (
                              <span className="cursor-pointer font-medium text-error-600 underline decoration-error-600 underline-offset-2">
                                  {citiesDisplay}
                              </span>
                          ),
                      })
                    : t.rich('stuck-on-cities', {
                          count: () => <span>{cities?.length}</span>,
                      })}
            </span>
        </div>
    )
}

export default ShowCities
