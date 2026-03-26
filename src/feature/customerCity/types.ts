/** Response of POST /v1/location/strategies */
export interface LocationStrategiesResult {
    byIp: LocationInfo | null
    byCoordinates: LocationInfo | null
    byAddress: LocationInfo | null
    preferred: LocationInfo
    resolvedLocation: {
        city: { id: string; name: string }
        state: { id: string; name: string }
        country: { id: string; name: string }
    }
    locationMismatch: boolean
    possibleVpnOrProxy: boolean
    vpn: unknown
}

export interface LocationInfo {
    country: string
    state: string
    city: string
    timezone: string
    ll: [number, number]
    countryCode: string
    source: string
    cachedAt: string
}

export interface LocationStrategiesResponse {
    success: boolean
    result: LocationStrategiesResult
}

/** Item from GET /v1/locations/cities/cache */
export interface CityCacheItem {
    id: string
    name: string
}

export interface CitiesCacheResponse {
    success: boolean
    result: CityCacheItem[]
}
