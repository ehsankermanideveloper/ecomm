'use client'

import React, { useEffect, useRef, useState } from 'react'
import { setOptions, importLibrary } from '@googlemaps/js-api-loader'

import { CityBoundMapProps } from './type'
import { cn } from '@/lib/utils'

const CityBoundMapMobile: React.FC<CityBoundMapProps> = ({
    apiKey,
    className,
    city,
    initialPosition,
    onLocationSelect,
}) => {
    const containerRef = useRef<HTMLDivElement | null>(null)
    const mapDivRef = useRef<HTMLDivElement | null>(null)

    const mapRef = useRef<google.maps.Map | null>(null)
    const geocoderRef = useRef<google.maps.Geocoder | null>(null)
    const boundsRef = useRef<google.maps.LatLngBounds | null>(null)

    const [isMapReady, setIsMapReady] = useState(false)

    const centerChangedTimeoutRef = useRef<number | null>(null)
    const centerListenerRef = useRef<google.maps.MapsEventListener | null>(null)

    // 1) Init Google Maps (new functional loader)
    useEffect(() => {
        let isMounted = true

        ;(async () => {
            // Set global options for the loader
            setOptions({
                language: 'fa',
                region: 'AF',
            })

            const { Map } = (await importLibrary(
                'maps'
            )) as google.maps.MapsLibrary
            const { Geocoder } = (await importLibrary(
                'geocoding'
            )) as google.maps.GeocodingLibrary

            if (!isMounted || !mapDivRef.current) return

            if (!mapRef.current) {
                mapRef.current = new Map(mapDivRef.current, {
                    center: { lat: 34.5, lng: 65 },
                    zoom: 6,
                    gestureHandling: 'greedy',
                })

                geocoderRef.current = new Geocoder()
                setIsMapReady(true)
            }
        })()

        return () => {
            isMounted = false

            if (centerListenerRef.current) {
                centerListenerRef.current.remove()
            }
            if (centerChangedTimeoutRef.current !== null) {
                window.clearTimeout(centerChangedTimeoutRef.current)
            }
        }
    }, [apiKey])

    // 2) Geocode city, set bounds + restriction, handle initial position, add center_changed listener
    useEffect(() => {
        if (!isMapReady) return
        if (!mapRef.current || !geocoderRef.current) return

        geocoderRef.current.geocode({ address: city }, (results, status) => {
            if (status !== 'OK' || !results || !results[0]) {
                console.error('Geocode city failed:', status)
                return
            }

            const geometry = results[0].geometry
            const g = (window as any).google as typeof google

            let bounds: google.maps.LatLngBounds

            if (geometry.viewport) bounds = geometry.viewport
            else if (geometry.bounds) bounds = geometry.bounds
            else
                bounds = new g.maps.LatLngBounds(
                    geometry.location,
                    geometry.location
                )

            boundsRef.current = bounds

            mapRef.current!.fitBounds(bounds)
            mapRef.current!.setOptions({
                restriction: {
                    latLngBounds: bounds,
                    strictBounds: true,
                },
            })

            if (initialPosition) {
                const pos = new g.maps.LatLng(
                    initialPosition.lat,
                    initialPosition.lng
                )

                if (bounds.contains(pos)) {
                    mapRef.current!.setCenter(pos)
                    mapRef.current!.setZoom(16)
                    triggerLocationFromCenter(pos)
                } else {
                    console.warn(
                        'Initial position is outside city bounds, ignoring it.'
                    )
                }
            } else {
                const center = bounds.getCenter()
                mapRef.current!.setCenter(center)
                triggerLocationFromCenter(center)
            }

            if (centerListenerRef.current) {
                centerListenerRef.current.remove()
            }

            centerListenerRef.current = mapRef.current!.addListener(
                'center_changed',
                () => {
                    if (centerChangedTimeoutRef.current !== null) {
                        window.clearTimeout(centerChangedTimeoutRef.current)
                    }

                    centerChangedTimeoutRef.current = window.setTimeout(() => {
                        if (!mapRef.current) return

                        const center = mapRef.current.getCenter()
                        if (!center) return

                        const b = boundsRef.current
                        if (b && !b.contains(center)) {
                            console.warn(
                                'Center outside city bounds (unexpected).'
                            )
                            return
                        }

                        triggerLocationFromCenter(center)
                    }, 500)
                }
            )
        })
    }, [city, isMapReady])

    const triggerLocationFromCenter = (latLng: google.maps.LatLng) => {
        if (!geocoderRef.current) {
            onLocationSelect?.({
                lat: latLng.lat(),
                lng: latLng.lng(),
            })
            return
        }

        geocoderRef.current.geocode({ location: latLng }, (results, status) => {
            if (status === 'OK' && results && results[0]) {
                const addressFa = results[0].formatted_address

                onLocationSelect?.({
                    lat: latLng.lat(),
                    lng: latLng.lng(),
                    address: addressFa,
                })
            } else {
                console.warn('Reverse geocode failed:', status)
                onLocationSelect?.({
                    lat: latLng.lat(),
                    lng: latLng.lng(),
                })
            }
        })
    }

    return (
        <div
            ref={containerRef}
            className={cn('relative h-full w-full', className)}
            style={{
                width: '100%',
                height: '100%',
                borderRadius: 8,
                overflow: 'hidden',
                border: '1px solid #ddd',
            }}
        >
            <div
                style={{
                    width: '100%',
                    height: '400px',
                }}
                ref={mapDivRef}
                className="h- w-full"
            />

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-1">
                    <svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        className="drop-shadow-md"
                    >
                        <path
                            d="M12 2C8.686 2 6 4.686 6 8c0 4.25 6 12 6 12s6-7.75 6-12c0-3.314-2.686-6-6-6zm0 8.5A2.5 2.5 0 1 1 12 5.5a2.5 2.5 0 0 1 0 5z"
                            fill="#ff4b4b"
                        />
                    </svg>

                    <div className="h-1.5 w-6 rounded-full bg-black/15" />
                </div>
            </div>
        </div>
    )
}

export default CityBoundMapMobile
