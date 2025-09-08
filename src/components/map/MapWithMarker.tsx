'use client'

import { GoogleMap, Marker } from '@react-google-maps/api'
import { CSSProperties, useEffect, useRef, useState } from 'react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useLocale, useTranslations } from 'next-intl'
import { useDebounceValue } from 'usehooks-ts'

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
    countryCode = 'af', // پیش‌فرض: افغانستان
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

    // تبدیل آدرس به مختصات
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

    // دریافت پیشنهادات برای ورودی جستجو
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

    // انتخاب پیشنهاد از لیست
    const handleSuggestionClick = async (placeId: string) => {
        setIsLoading(true)
        const geocoder = new google.maps.Geocoder()
        geocoder.geocode({ placeId, language }, (results, status) => {
            setIsLoading(false)
            if (status === 'OK' && results && results[0].geometry) {
                const { lat, lng } = results[0].geometry.location
                const newLocation = { lat: lat(), lng: lng() }
                setMarkerPosition(newLocation)
                setAddress(formatAddress(results[0].address_components))
                map?.panTo(newLocation)
                setSuggestions([])
            }
        })
    }

    // تبدیل مختصات به آدرس خوانا
    const getAddressFromLatLng = async (lat: number, lng: number) => {
        setIsLoading(true)
        try {
            const response = await fetch(
                `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_MAPS_API_KEY}&language=${language}`
            )
            const data = await response.json()
            if (data.results.length > 0) {
                console.log(formatAddress(data.results[0].address_components))
                console.log(data.results[0].address_components)
                setAddress(formatAddress(data.results[0].address_components))
            } else {
                setAddress(t('address-not-found'))
            }
        } catch (error) {
            console.error('Error fetching address:', error)
            setAddress(t('address-error'))
        } finally {
            setIsLoading(false)
        }
    }

    // Format address for readability
    const formatAddress = (
        components: google.maps.GeocoderAddressComponent[]
    ): string => {
        // Define address component types and their priorities
        const addressComponents = [
            { type: 'subpremise', label: 'unit' },
            { type: 'premise', label: 'building' },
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

        // Build address string with proper formatting
        const addressParts = [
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

    // مدیریت کلیک روی نقشه برای تنظیم مارکر
    const handleMapClick = (event: google.maps.MapMouseEvent) => {
        if (event.latLng) {
            const lat = event.latLng.lat()
            const lng = event.latLng.lng()
            setMarkerPosition({ lat, lng })
            getAddressFromLatLng(lat, lng)
            setSuggestions([])
        }
    }

    // ذخیره اطلاعات
    const handleSave = () => {
        if (onChangeValue) onChangeValue({ location: markerPosition, address })
    }

    // مقداردهی اولیه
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

    // مدیریت جستجوی Debounced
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
                <Input
                    ref={inputRef}
                    type="text"
                    placeholder={t('map-pin-placeholder')}
                    className="w-full border-0 p-0 text-base duration-200 focus:border-2 focus:p-2"
                    onChange={(e) => setAddress(e.currentTarget.value)}
                    value={address}
                    disabled={isLoading}
                />
                {isLoading && (
                    <p className="mt-1 text-sm text-grayscale-700">
                        {t('loading')}
                    </p>
                )}
                {address && !isLoading && (
                    <p className="mt-1 text-sm text-grayscale-700">
                        {t('address-select')}: {address}
                    </p>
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
