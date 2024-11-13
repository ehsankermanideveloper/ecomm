'use client'
import mapboxgl from 'mapbox-gl'
import React, { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import 'mapbox-gl/dist/mapbox-gl.css'
import { Location } from '@/queries/addresses/addresses'

interface Props {
    marker?: Location
    className?: string
    zoom?: number
}

mapboxgl.accessToken =
    'pk.eyJ1IjoiZHJ0YWxlYiIsImEiOiJjbHZhb21mNmgwMDk2MmtvMzNzcTNiNWl6In0.U74BtLQtTZ_rjTUL4eBKjw'

const ShowLocationMap: React.FC<Props> = ({ marker, className, zoom = 9 }) => {
    const mapContainer = useRef<HTMLDivElement | null>(null)
    const mapRef = useRef<mapboxgl.Map | null>(null)
    const lastMarkerRef = useRef<mapboxgl.Marker | null>(null)

    useEffect(() => {
        if (!mapContainer.current) return

        // Initialize Mapbox map
        mapRef.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/streets-v9',
            center: marker
                ? [marker.longitude, marker.latitude]
                : [59.495423, 36.25279],
            zoom,
        })

        return () => {
            // Clean up map instance on unmount
            mapRef.current?.remove()
        }
    }, [])

    useEffect(() => {
        if (!mapRef.current || !marker) return

        // Update map center and zoom when `marker` or `zoom` changes
        mapRef.current.flyTo({
            center: [marker?.longitude, marker?.latitude],
            zoom,
        })

        // Remove the last marker if it exists
        lastMarkerRef.current?.remove()

        // Add a new marker and update lastMarkerRef
        const newMarker = new mapboxgl.Marker()
            .setLngLat([marker?.longitude, marker?.latitude])
            .setPopup(new mapboxgl.Popup().setHTML('<BiHome/>'))
            .addTo(mapRef.current)

        lastMarkerRef.current = newMarker
    }, [marker, zoom])

    return (
        <div className={cn('relative h-full w-full', className)}>
            <div ref={mapContainer} className="absolute h-full w-full" />
        </div>
    )
}

export default ShowLocationMap
