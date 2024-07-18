'use client'
import mapboxgl from '!mapbox-gl'
import React, { useEffect, useRef, useState } from 'react'
import { ViewStateChangeEvent } from 'react-map-gl'

import 'mapbox-gl/dist/mapbox-gl.css'
import { cn } from '@/lib/utils'

interface Props {
    initialViewPort?: {
        latitude: number
        longitude: number
        zoom: number
    }
    initialMarkers?: any[]
    setCenterOnQueryParams?: boolean
    moveEndHandler?: (map: ViewStateChangeEvent | undefined) => void
    className?: string
}

type Location = {
    latitude: number
    longitude: number
}
const MapContainer: React.FC<Props> = ({ initialViewPort, initialMarkers,className }) => {
    const mapContainer = useRef(null)
    const mapRef = useRef(null)

    console.log({ initialMarkers, initialViewPort })

    useEffect(() => {
        if (mapRef.current) {
            mapRef.current?.flyTo({
                center: [59.495423, 36.25279],
                zoom: 8,
            })
        }
    }, [initialViewPort])

    mapboxgl.accessToken =
        'pk.eyJ1IjoiZHJ0YWxlYiIsImEiOiJjbHZhb21mNmgwMDk2MmtvMzNzcTNiNWl6In0.U74BtLQtTZ_rjTUL4eBKjw'

    useEffect(() => {
        mapRef.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/streets-v9',
            center: [59.495423, 36.25279],
            zoom: 8,
        })

        mapRef.current.on('moveend', () => {
            const newCenter = mapRef.current.getCenter()
            const newZoom = mapRef.current.getZoom()
            const selectedLocation = mapRef.current
            console.log({ selectedLocation })
        })

        return () => {
            if (mapRef.current) {
                mapRef.current.remove()
            }
        }
    }, [])

    return (
        <div className={cn("relative h-full w-full",className)}>
            <div ref={mapContainer} className="absolute h-full w-full" />
        </div>
    )
}

export default MapContainer
