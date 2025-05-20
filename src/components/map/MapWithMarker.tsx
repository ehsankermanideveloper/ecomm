'use client'

import { GoogleMap, Marker } from '@react-google-maps/api'
import { CSSProperties, useEffect, useRef, useState } from 'react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useTranslations } from 'next-intl'
import GoogleProvider from '@/appProviders/GoogleProvider'

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_MAP as string

type LocationType = {
    lat: number
    lng: number
}
interface MapWithMarkerProps {
    defaultAddress?: string
    defaultLocation?: LocationType
    onChangeValue?: (data: {
        location?: LocationType
        address?: string
    }) => void
    containerStyle?: CSSProperties
    backHandle?: () => void
}

export default function MapWithMarker({
    defaultAddress,
    defaultLocation = {
        lat: 34.5553, // Default center (Kabul, Afghanistan)
        lng: 69.2075,
    },
    onChangeValue,
    containerStyle = {
        width: '100%',
        height: '500px',
    },
    backHandle,
}: MapWithMarkerProps) {
    const t = useTranslations()
    const [markerPosition, setMarkerPosition] = useState(defaultLocation)
    const [address, setAddress] = useState('')
    const [suggestions, setSuggestions] = useState<
        google.maps.places.AutocompletePrediction[]
    >([])
    const [map, setMap] = useState<google.maps.Map | null>(null)
    const inputRef = useRef<HTMLInputElement>(null)
    const autocompleteService =
        useRef<google.maps.places.AutocompleteService | null>(null)

    // Convert Address to Lat/Lng
    const getCoordinatesFromAddress = async (address: string) => {
        const geocoder = new google.maps.Geocoder()
        geocoder.geocode({ address }, (results, status) => {
            if (status === 'OK' && results && results[0].geometry) {
                const { lat, lng } = results[0].geometry.location
                const newLocation = { lat: lat(), lng: lng() }
                setMarkerPosition(newLocation)
                setAddress(results[0]?.formatted_address)
                map?.panTo(newLocation)
            }
        })
    }

    // Fetch suggestions for search input
    const handleSearchChange = async (value: string) => {
        setAddress(value)
        if (value.length < 2 || !autocompleteService.current) {
            setSuggestions([])
            return
        }

        autocompleteService.current.getPlacePredictions(
            { input: value },
            (predictions) => {
                if (predictions) {
                    setSuggestions(predictions)
                } else {
                    setSuggestions([])
                }
            }
        )
    }

    // Select suggestion from list
    const handleSuggestionClick = async (placeId: string) => {
        const geocoder = new google.maps.Geocoder()
        geocoder.geocode({ placeId }, (results, status) => {
            if (status === 'OK' && results && results[0].geometry) {
                const { lat, lng } = results[0].geometry.location
                const newLocation = { lat: lat(), lng: lng() }
                setMarkerPosition(newLocation)
                setAddress(results[0].formatted_address)

                map?.panTo(newLocation)
                setSuggestions([])
            }
        })
    }

    // Reverse Geocode to get address from Lat/Lng
    const getAddressFromLatLng = async (lat: number, lng: number) => {
        try {
            const response = await fetch(
                `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_MAPS_API_KEY}`
            )
            const data = await response.json()
            if (data.results.length > 0) {
                setAddress(data.results[0].formatted_address)
            } else {
                setAddress(t('address-not-found'))
            }
        } catch (error) {
            console.error('Error fetching address:', error)
            setAddress(t('address-error'))
        }
    }

    // Handle map click to set marker dynamically
    const handleMapClick = (event: google.maps.MapMouseEvent) => {
        if (event.latLng) {
            const lat = event.latLng.lat()
            const lng = event.latLng.lng()

            setMarkerPosition({ lat, lng })
            getAddressFromLatLng(lat, lng)
            setSuggestions([])
        }
    }

    const handleSave = () => {
        if (onChangeValue) onChangeValue({ location: markerPosition, address })
    }

    useEffect(() => {
        if (defaultAddress && window?.google) {
            autocompleteService.current =
                new google.maps.places.AutocompleteService()

            getCoordinatesFromAddress(defaultAddress)
        }
    }, [defaultAddress])

    return (
        <GoogleProvider>
            <div className="space-y-5 bg-white text-grayscale-950">
                <div>
                    <p className="text-lg font-semibold">
                        {t('map-pin-message')}
                    </p>
                    <p className="text-sm font-medium text-grayscale-700">
                        {t('map-pin-message2')}
                    </p>
                </div>
                <div className="relative mb-2">
                    <Input
                        ref={inputRef}
                        type="text"
                        placeholder={t('map-pin-placeholder')}
                        className="w-full border-0 p-0 text-base duration-200 focus:border-2 focus:p-2"
                        onChange={(e) =>
                            handleSearchChange(e.currentTarget.value)
                        }
                        value={address}
                    />
                    {suggestions?.length > 0 && (
                        <ul className="absolute z-10 mt-1 max-h-48 w-full overflow-y-auto border bg-white shadow-lg">
                            {suggestions?.map((suggestion) => (
                                <li
                                    key={suggestion?.place_id}
                                    className="cursor-pointer p-2 hover:bg-gray-100"
                                    onClick={() =>
                                        handleSuggestionClick(
                                            suggestion?.place_id
                                        )
                                    }
                                >
                                    {suggestion.description}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <GoogleMap
                    mapContainerStyle={containerStyle}
                    center={markerPosition}
                    zoom={14}
                    onLoad={setMap}
                    onClick={handleMapClick} // Enable dynamic marker placement
                >
                    <Marker position={markerPosition} />
                </GoogleMap>
                <p className="text-sm font-semibold text-grayscale-700">
                    {t('address-shipment')}
                </p>

                <div className="sticky -bottom-2 flex items-center gap-3 bg-white py-3">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={backHandle}
                    >
                        {t('back')}
                    </Button>
                    <Button
                        type="button"
                        variant="default"
                        onClick={handleSave}
                    >
                        {t('save-information')}
                    </Button>
                </div>
            </div>
        </GoogleProvider>
    )
}
