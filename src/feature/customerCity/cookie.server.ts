import { cookies } from 'next/headers'

import { CUSTOMER_CITY_ID_COOKIE } from './constants'

/**
 * Server-side read of customerCityId from the incoming request cookies.
 * Works in Server Components / Route Handlers.
 */
export function getCustomerCityIdFromServerCookies(): string | undefined {
    const customerCityId = cookies()?.get(CUSTOMER_CITY_ID_COOKIE)
    return customerCityId?.value
}
