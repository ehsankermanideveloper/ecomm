'use client'

import { useCallback } from 'react'
import { fetchLocationStrategies } from '../api'
import { getCustomerCityIdFromCookie, setCustomerCityIdCookie } from '../cookie'

export interface UseCustomerCityOptions {
    /** Only run if cookie is not already set */
    onlyIfMissing?: boolean
}

export function useCustomerCity(options: UseCustomerCityOptions = {}) {
    const { onlyIfMissing = true } = options

    const resolveAndSaveCity = useCallback(async (): Promise<string | null> => {
        if (onlyIfMissing && getCustomerCityIdFromCookie()) {
            return getCustomerCityIdFromCookie() ?? null
        }

        const tryWithCoordinates = (lat: number, lon: number) =>
            fetchLocationStrategies({ lat, lon })
        const tryWithIpOnly = () => fetchLocationStrategies({})

        if (!('geolocation' in navigator)) {
            const response = await tryWithIpOnly()
            if (
                response.success &&
                response.result?.resolvedLocation?.city?.id
            ) {
                const cityId = response.result.resolvedLocation.city.id
                setCustomerCityIdCookie(cityId)
                return cityId
            }
            return null
        }

        return new Promise((resolve) => {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude
                    const lon = position.coords.longitude
                    const response = await tryWithCoordinates(lat, lon)
                    if (
                        response.success &&
                        response.result?.resolvedLocation?.city?.id
                    ) {
                        const cityId = response.result.resolvedLocation.city.id
                        setCustomerCityIdCookie(cityId)
                        resolve(cityId)
                    } else {
                        resolve(null)
                    }
                },
                async () => {
                    const response = await tryWithIpOnly()
                    if (
                        response.success &&
                        response.result?.resolvedLocation?.city?.id
                    ) {
                        const cityId = response.result.resolvedLocation.city.id
                        setCustomerCityIdCookie(cityId)
                        resolve(cityId)
                    } else {
                        resolve(null)
                    }
                },
                { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
            )
        })
    }, [onlyIfMissing])

    return {
        resolveAndSaveCity,
        getCityId: getCustomerCityIdFromCookie,
    }
}
