'use client'

import { useEffect, useState } from 'react'
import {
    CUSTOMER_CITY_UPDATED_EVENT,
    getCustomerCityIdFromCookie,
} from '../cookie'

/**
 * Reads customer city id from cookie and re-renders when it changes
 * (via setCustomerCityIdCookie / clearCustomerCityIdCookie).
 */
export function useCustomerCityId(): string | undefined {
    const [cityId, setCityId] = useState<string | undefined>(() =>
        typeof window !== 'undefined' ? getCustomerCityIdFromCookie() : undefined
    )

    useEffect(() => {
        const sync = () => setCityId(getCustomerCityIdFromCookie())
        sync()
        window.addEventListener(CUSTOMER_CITY_UPDATED_EVENT, sync)
        return () =>
            window.removeEventListener(CUSTOMER_CITY_UPDATED_EVENT, sync)
    }, [])

    return cityId
}
