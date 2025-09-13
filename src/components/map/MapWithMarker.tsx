'use client'

import { GoogleMap, Marker } from '@react-google-maps/api'
import { CSSProperties, useEffect, useRef, useState } from 'react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useLocale, useTranslations } from 'next-intl'
import { useDebounceValue } from 'usehooks-ts'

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
    countryCode?: string // کد کشور برای محدود کردن پیشنهادات (مثلاً 'ir' یا 'af')
}

export default function MapWithMarker({
    defaultAddress,
    defaultLocation = {
        lat: 34.5553, // مرکز پیش‌فرض (کابل، افغانستان)
        lng: 69.2075,
    },
    onChangeValue,
    containerStyle = {
        width: '100%',
        height: '500px',
    },
    backHandle,
    countryCode = 'af',
}: MapWithMarkerProps) {
    const language = useLocale()
    const t = useTranslations()
    const [markerPosition, setMarkerPosition] = useState(defaultLocation)
    const [address, setAddress] = useState(defaultAddress || '')
    const [suggestions, setSuggestions] = useState<
        google.maps.places.AutocompletePrediction[]
    >([])
    const [isLoading, setIsLoading] = useState(false)
    const [map, setMap] = useState<google.maps.Map | null>(null)
    const inputRef = useRef<HTMLInputElement>(null)
    const autocompleteService =
        useRef<google.maps.places.AutocompleteService | null>(null)
    const [debouncedAddress] = useDebounceValue(address, 500)

    const getCoordinatesFromAddress = async (address: string) => {
        setIsLoading(true)
        const geocoder = new google.maps.Geocoder()
        geocoder.geocode(
            {
                address,
                language,
                componentRestrictions: { country: countryCode },
            },
            (results, status) => {
                setIsLoading(false)
                if (status === 'OK' && results && results[0].geometry) {
                    const { lat, lng } = results[0].geometry.location
                    const newLocation = { lat: lat(), lng: lng() }
                    setMarkerPosition(newLocation)
                    setAddress(results[0].formatted_address)
                    map?.panTo(newLocation)
                }
            }
        )
    }

    const handleSearchChange = async (value: string) => {
        if (value.length < 2 || !autocompleteService.current) {
            setSuggestions([])
            return
        }

        autocompleteService.current.getPlacePredictions(
            {
                input: value,
                language,
                componentRestrictions: { country: countryCode },
            },
            (predictions) => {
                setSuggestions(predictions || [])
            }
        )
    }

    const handleSuggestionClick = async (placeId: string) => {
        setIsLoading(true)
        const placeService = new google.maps.places.PlacesService(
            map as google.maps.Map
        )

        placeService.getDetails(
            { placeId, fields: ['name', 'geometry', 'address_components'] },
            (place, status) => {
                setIsLoading(false)
                if (
                    status === google.maps.places.PlacesServiceStatus.OK &&
                    place?.geometry
                ) {
                    const { lat, lng } = place.geometry.location!
                    const newLocation = { lat: lat(), lng: lng() }
                    setMarkerPosition(newLocation)
                    setAddress(
                        formatAddress(
                            place.address_components || [],
                            place.name
                        )
                    )
                    map?.panTo(newLocation)
                    setSuggestions([])
                }
            }
        )
    }

    const getAddressFromLatLng = async (lat: number, lng: number) => {
        const geocoder = new google.maps.Geocoder()
        const placeService = new google.maps.places.PlacesService(
            map as google.maps.Map
        )
        const location = new window.google.maps.LatLng(lat, lng)

        setIsLoading(true)
        geocoder.geocode({ location, language }, (results, status) => {
            setIsLoading(false)
            const route = results?.find((item) => item.types.includes('route'))

            if (status === 'OK' && results && results.length > 0) {
                if (route) {
                    placeService.getDetails(
                        {
                            placeId: route.place_id,
                            fields: ['name', 'address_components'],
                        },
                        (place, placeStatus) => {
                            const checker =
                                placeStatus ===
                                google.maps.places.PlacesServiceStatus.OK

                            if (checker) {
                                setAddress(
                                    formatAddress(route.address_components)
                                )
                            } else {
                                setAddress(
                                    formatAddress(
                                        route.address_components,
                                        place?.name
                                    )
                                )
                            }
                        }
                    )
                }
            } else if (status === 'ZERO_RESULTS') {
                setAddress(t('address-not-found'))
            } else {
                console.error('Geocoder failed due to:', status)
                setAddress(t('address-error'))
            }
        })
    }

    // Format address for readability
    const formatAddress = (
        components: google.maps.GeocoderAddressComponent[],
        placeName?: string
    ): string => {
        // Define address component types and their priorities
        const addressComponents = [
            { type: 'subpremise', label: 'unit' },
            { type: 'premise', label: 'building' },
            { type: 'point_of_interest', label: 'placeName' },
            { type: 'street_number', label: 'streetNumber' },
            { type: 'route', label: 'street' },
            { type: 'sublocality', label: 'neighborhood' },
            { type: 'locality', label: 'city' },
            { type: 'administrative_area_level_1', label: 'state' },
            { type: 'administrative_area_level_2', label: 'state' },
            { type: 'country', label: 'country' },
            { type: 'postal_code', label: 'postalCode' },
        ] as const

        // Extract and format address parts with error handling
        const formattedParts = addressComponents.reduce<Record<string, string>>(
            (acc, { type, label }) => {
                try {
                    const component = components.find((comp) =>
                        comp.types.includes(type)
                    )

                    if (component) {
                        acc[label] = component.long_name
                    }
                } catch (error) {
                    console.error(
                        `Error processing address component ${type}:`,
                        error
                    )
                }
                return acc
            },
            {}
        )

        if (placeName) {
            formattedParts.placeName = placeName
        }

        // Build address string with proper formatting
        const addressParts = [
            formattedParts.placeName,
            [formattedParts.unit, formattedParts.building]
                .filter(Boolean)
                .join('/'),
            [formattedParts.streetNumber, formattedParts.street]
                .filter(Boolean)
                .join(' '),
            formattedParts.neighborhood,
            formattedParts.city,
            formattedParts.state,
            formattedParts.country,
            formattedParts.postalCode,
        ]

        const formattedAddress = addressParts.filter(Boolean).join(', ').trim()

        return formattedAddress || t('address-not-found')
    }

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
        if (defaultLocation && defaultAddress) {
            setAddress(defaultAddress)
            setMarkerPosition(defaultLocation)
            map?.panTo(defaultLocation)
            return
        }
        if (defaultAddress && window?.google) {
            autocompleteService.current =
                new google.maps.places.AutocompleteService()
            getCoordinatesFromAddress(defaultAddress)
        }
    }, [defaultAddress, defaultLocation, map])

    useEffect(() => {
        handleSearchChange(debouncedAddress)
    }, [debouncedAddress])

    return (
        <div className="space-y-5 bg-white text-grayscale-950">
            <div>
                <p className="text-lg font-semibold">{t('map-pin-message')}</p>
                <p className="text-sm font-medium text-grayscale-700">
                    {t('map-pin-message2')}
                </p>
            </div>
            <div className="relative mb-2">
                {/* <Input
                    ref={inputRef}
                    type="text"
                    placeholder={t('map-pin-placeholder')}
                    className="w-full border-0 p-0 text-base duration-200 focus:border-2 focus:p-2"
                    onChange={(e) => setAddress(e.currentTarget.value)}
                    value={address}
                    disabled
                /> */}
                {isLoading && (
                    <p className="mt-1 text-sm text-grayscale-700">
                        {t('loading')}
                    </p>
                )}
                {address && !isLoading && (
                    <p className="mt-1 text-grayscale-950">{address}</p>
                )}
                {suggestions?.length > 0 && (
                    <ul className="absolute z-10 mt-1 max-h-48 w-full overflow-y-auto border bg-white shadow-lg">
                        {suggestions?.map((suggestion) => (
                            <li
                                key={suggestion?.place_id}
                                className="cursor-pointer p-2 hover:bg-gray-100"
                                onClick={() =>
                                    handleSuggestionClick(suggestion?.place_id)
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
                onClick={handleMapClick}
            >
                <Marker position={markerPosition} />
            </GoogleMap>
            <p className="text-sm font-semibold text-grayscale-700">
                {t('address-shipment')}
            </p>
            <div className="sticky -bottom-2 flex items-center gap-3 bg-white py-3">
                <Button type="button" variant="outline" onClick={backHandle}>
                    {t('back')}
                </Button>
                <Button type="button" variant="default" onClick={handleSave}>
                    {t('save-information')}
                </Button>
            </div>
        </div>
    )
}
