import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'
import type {
    CitiesCacheResponse,
    LocationStrategiesResponse,
    LocationStrategiesResult,
} from './types'

export interface LocationStrategiesInput {
    lat?: number
    lon?: number
}

export async function fetchLocationStrategies(
    input: LocationStrategiesInput = {}
): Promise<Response<LocationStrategiesResult>> {
    const body =
        input.lat != null && input.lon != null
            ? { lat: input.lat, lon: input.lon }
            : {}
    const res = await fetchWithAuth('/v1/location/strategies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    })
    const data: LocationStrategiesResponse = await res.json()
    if (!data.success || !data.result) {
        return { success: false }
    }
    return { success: true, result: data.result }
}

/** GET /v1/locations/cities/cache - list of cities for location selector */
export async function fetchCitiesCache(): Promise<
    Response<CitiesCacheResponse['result']>
> {
    const res = await fetchWithAuth('/v1/locations/cities/cache')
    const data: CitiesCacheResponse = await res.json()
    if (!data.success || !Array.isArray(data.result)) {
        return { success: false }
    }
    return { success: true, result: data.result }
}
