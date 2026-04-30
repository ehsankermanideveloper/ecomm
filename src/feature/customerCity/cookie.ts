import Cookies from 'js-cookie'

export const CUSTOMER_CITY_ID_COOKIE = 'customerCityId'
/** Dispatched after cookie is set or cleared so UI/queries can sync. */
export const CUSTOMER_CITY_UPDATED_EVENT = 'customer-city-updated'
const COOKIE_OPTIONS = { expires: 365, path: '/' } as const

function notifyCustomerCityUpdated(): void {
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event(CUSTOMER_CITY_UPDATED_EVENT))
    }
}

export function setCustomerCityIdCookie(cityId: string): void {
    Cookies.set(CUSTOMER_CITY_ID_COOKIE, cityId, COOKIE_OPTIONS)
    notifyCustomerCityUpdated()
}

export function getCustomerCityIdFromCookie(): string | undefined {
    return Cookies.get(CUSTOMER_CITY_ID_COOKIE)
}

export function clearCustomerCityIdCookie(): void {
    Cookies.remove(CUSTOMER_CITY_ID_COOKIE, { path: '/' })
    notifyCustomerCityUpdated()
}
