'use client'

import { Children } from '@/_types'
import { useJsApiLoader } from '@react-google-maps/api'

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_MAP as string

export default function GoogleProvider({ children }: Children) {
    const { isLoaded, loadError } = useJsApiLoader({
        googleMapsApiKey: GOOGLE_MAPS_API_KEY,
        libraries: ['places'],
    })

    if (loadError) {
        return (
            <>
                <div className="text-center text-[10px] text-red-500">
                    Error loading Google Maps.
                </div>
                {children}
            </>
        )
    }

    return <>{children}</>
}
