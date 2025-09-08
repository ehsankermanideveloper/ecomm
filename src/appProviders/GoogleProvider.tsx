'use client'

import { Children } from '@/_types'
import { useJsApiLoader } from '@react-google-maps/api'
import { useLocale } from 'next-intl'

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_MAP as string

export default function GoogleProvider({ children }: Children) {
    const locale = useLocale()
    const { isLoaded, loadError } = useJsApiLoader({
        googleMapsApiKey: GOOGLE_MAPS_API_KEY,
        libraries: ['places'],
        language: locale,
    })

    if (loadError) {
        return (
            <div className="text-center text-red-500">
                Error loading Google Maps.
            </div>
        )
    }

    if (!isLoaded) {
        return (
            <div className="flex w-full items-center justify-center">
                <div className="aspect-square w-10 animate-spin rounded-full border-t-4 border-primary-500"></div>
            </div>
        )
    }

    return <>{children}</>
}
