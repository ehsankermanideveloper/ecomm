'use client'
import mapboxgl from 'mapbox-gl'
import React, { useEffect, useRef, useState } from 'react'
import { ViewStateChangeEvent } from 'react-map-gl'
import useLocation from '@/hooks/useLocation'
import { cn } from '@/lib/utils'
import 'mapbox-gl/dist/mapbox-gl.css'
import { Button } from '../ui/button'
import { Location } from '@/queries/addresses/addresses'
import { RecordCircle } from 'iconsax-react'

interface Props {
    initialViewPort?: {
        latitude: number
        longitude: number
        zoom: number
    }
    initialMarkers?: Location[]
    setCenterOnQueryParams?: boolean
    moveEndHandler?: (map: ViewStateChangeEvent | undefined) => void
    onSelectLocation?: (location: Location) => void
    className?: string
}

const SelectLocationMap: React.FC<Props> = ({
    initialViewPort,
    className,
    onSelectLocation,
}) => {
    const [marker, setMarker] = useState<Location | any>()
    const lastMarkerRef = useRef<mapboxgl.Marker | null>(null)
    const [zoom, setZoom] = useState<number>(9)
    const mapContainer = useRef(null)
    const mapRef = useRef<any>(null)
    useEffect(() => {
        if (marker && onSelectLocation) onSelectLocation(marker)
    }, [marker, zoom, onSelectLocation])

    const {
        error: getLocationError,
        location: userLocation,
        refetch: refetchUserLocation,
    } = useLocation()

    useEffect(() => {
        if (initialViewPort?.latitude) {
            setMarker({
                latitude: initialViewPort.latitude,
                longitude: initialViewPort.longitude,
            })
            setZoom(14)
        } else if (!initialViewPort?.latitude && getLocationError === null)
            setMarker({
                latitude: userLocation?.latitude,
                longitude: userLocation?.longitude,
            })
        else
            setMarker({
                latitude: 34.2269289,
                longitude: 62.6894919,
                // latitude: 36.25279,
                // longitude: 59.495423,
            })
    }, [getLocationError, userLocation])

    useEffect(() => {
        if (mapRef.current) {
            mapRef.current?.flyTo({
                center: marker
                    ? [marker.longitude, marker.latitude]
                    : [59.495423, 36.25279],
                zoom,
            })

            // Remove the last marker if it exists
            if (lastMarkerRef.current) {
                lastMarkerRef.current.remove()
            }

            // Add the new marker and update the lastMarkerRef
            if (marker) {
                const newMarker = new mapboxgl.Marker()
                    .setLngLat([marker.longitude!, marker.latitude!])
                    .setPopup(new mapboxgl.Popup().setHTML(`<BiHome/>`))
                    .addTo(mapRef.current)

                lastMarkerRef.current = newMarker
            }
        }
    }, [zoom, marker])

    mapboxgl.accessToken =
        'pk.eyJ1IjoiZHJ0YWxlYiIsImEiOiJjbHZhb21mNmgwMDk2MmtvMzNzcTNiNWl6In0.U74BtLQtTZ_rjTUL4eBKjw'

    useEffect(() => {
        mapRef.current = new mapboxgl.Map({
            container: mapContainer.current!,
            style: 'mapbox://styles/mapbox/streets-v9',
            center: marker
                ? [marker.longitude, marker.latitude]
                : [59.495423, 36.25279],
            zoom,
        })

        mapRef.current.on('click', (event: any) => {
            const { lng, lat } = event.lngLat
            setMarker({
                longitude: lng,
                latitude: lat,
            })
            setZoom(mapRef.current.getZoom())
        })

        return () => {
            if (mapRef.current) {
                mapRef.current.remove()
            }
        }
    }, [])

    useEffect(() => {
        if (initialViewPort?.latitude)
            setMarker({
                latitude: initialViewPort?.latitude,
                longitude: initialViewPort?.longitude,
            })
    }, [initialViewPort?.latitude])
    return (
        <div className={cn('relative h-full w-full', className)}>
            <Button
                variant="ghost"
                className="absolute bottom-32 end-2 z-50 lg:bottom-10 lg:end-5"
                onClick={() => refetchUserLocation()}
            >
                <RecordCircle />
            </Button>
            <div ref={mapContainer} className="absolute h-full w-full" />
        </div>
    )
}

export default SelectLocationMap
