import React from 'react'
import Loading from '@/components/loading/Loading'
import { LoadScript } from '@react-google-maps/api'
import { Children } from '@/_types'

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_MAP as string

export default function GoogleProvider({ children }: Children) {
    return (
        <LoadScript
            googleMapsApiKey={GOOGLE_MAPS_API_KEY}
            libraries={['places']}
            loadingElement={<Loading />}
        >
            {children}
        </LoadScript>
    )
}
