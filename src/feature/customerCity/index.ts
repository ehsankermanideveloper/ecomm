export { fetchLocationStrategies, fetchCitiesCache } from './api'
export type { LocationStrategiesInput } from './api'
export { CUSTOMER_CITY_ID_COOKIE, CUSTOMER_CITY_UPDATED_EVENT } from './constants'
export {
    getCustomerCityIdFromCookie,
    setCustomerCityIdCookie,
    clearCustomerCityIdCookie,
} from './cookie'
export { useCustomerCity } from './hooks/useCustomerCity'
export { useCustomerCityId } from './hooks/useCustomerCityId'
export type { UseCustomerCityOptions } from './hooks/useCustomerCity'
export { useCitiesCache } from './hooks/useCitiesCache'
export { default as CustomerCityDetector } from './components/CustomerCityDetector'
export { default as ShowLocation } from './components/ShowLocation'
export type {
    LocationStrategiesResult,
    LocationStrategiesResponse,
    LocationInfo,
    CityCacheItem,
    CitiesCacheResponse,
} from './types'
