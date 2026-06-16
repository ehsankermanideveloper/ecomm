'use client'

import { useLocale, useTranslations } from 'next-intl'
import {
    CSSProperties,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import CityBoundMap from '../form/selectLocationByCity'
import useMapReverseGeocode from '@/queries/addresses/useMapReverseGeocode'

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_MAP as string

type LocationType = { lat: number; lng: number }

interface MapWithMarkerProps {
    city: string
    defaultAddress?: string
    defaultLocation?: LocationType
    onChangeValue?: (data: {
        location?: LocationType
        address?: string
    }) => void
    containerStyle?: CSSProperties // kept for backwards compatibility (not used by CityBoundMap)
    backHandle?: () => void
}

function isRtlLocale(locale: string) {
    return locale === 'fa-AF' || locale === 'ps' || locale.startsWith('fa')
}

function safeGetGoogle() {
    if (typeof window === 'undefined') return null
    return (window as any).google as typeof google | undefined
}

export default function MapWithMarker({
    city,
    defaultAddress,
    defaultLocation,
    onChangeValue,
    containerStyle, // unused with CityBoundMap
    backHandle,
}: MapWithMarkerProps) {
    const locale = useLocale()
    const t = useTranslations()
    const rtl = useMemo(() => isRtlLocale(locale), [locale])

    const [markerPosition, setMarkerPosition] = useState<
        LocationType | undefined
    >(defaultLocation)
    const [address, setAddress] = useState(defaultAddress ?? '')
    const [suggestions, setSuggestions] = useState<
        google.maps.places.AutocompletePrediction[]
    >([])
    const [isLoading, setIsLoading] = useState(false)
    const [hasGoogleReady, setHasGoogleReady] = useState(false)

    const inputRef = useRef<HTMLInputElement>(null)
    const autocompleteServiceRef =
        useRef<google.maps.places.AutocompleteService | null>(null)
    const geocoderRef = useRef<google.maps.Geocoder | null>(null)
    const placesServiceRef = useRef<google.maps.places.PlacesService | null>(
        null
    )
    const reqSeq = useRef(0)
    const debounceTimer = useRef<number | null>(null)

    const { mutateAsync } = useMapReverseGeocode()
    // Initialize google services once available
    useEffect(() => {
        const g = safeGetGoogle()
        if (!g?.maps) return

        setHasGoogleReady(true)

        if (!geocoderRef.current) geocoderRef.current = new g.maps.Geocoder()
        if (!autocompleteServiceRef.current)
            autocompleteServiceRef.current =
                new g.maps.places.AutocompleteService()

        // PlacesService requires an HTMLElement (we use a detached div)
        if (!placesServiceRef.current) {
            const el = document.createElement('div')
            placesServiceRef.current = new g.maps.places.PlacesService(el)
        }
    }, [])

    // Format address for readability (stable + safer)
    const formatAddress = useCallback(
        (
            components: google.maps.GeocoderAddressComponent[],
            placeName?: string
        ): string => {
            const types = [
                { type: 'subpremise', key: 'unit' },
                { type: 'premise', key: 'building' },
                { type: 'street_number', key: 'streetNumber' },
                { type: 'route', key: 'street' },
                { type: 'sublocality', key: 'neighborhood' },
                { type: 'locality', key: 'city' },
                { type: 'administrative_area_level_1', key: 'state' },
                { type: 'country', key: 'country' },
                { type: 'postal_code', key: 'postalCode' },
            ] as const

            const parts: Record<string, string> = {}

            for (const { type, key } of types) {
                const comp = components?.find((c) => c.types?.includes(type))
                if (comp?.long_name) parts[key] = comp.long_name
            }

            if (placeName) parts.placeName = placeName

            const addressParts = [
                parts.placeName,
                [parts.unit, parts.building].filter(Boolean).join('/'),
                [parts.streetNumber, parts.street].filter(Boolean).join(' '),
                parts.neighborhood,
                parts.city,
                parts.state,
                parts.country,
                // parts.postalCode,
            ].filter(Boolean)

            return rtl
                ? addressParts.reverse().join(', ').trim()
                : addressParts.join(', ').trim()
        },
        [rtl]
    )

    const geocodeByAddress = useCallback(
        async (addr: string) => {
            if (!geocoderRef.current) return
            const seq = ++reqSeq.current
            setIsLoading(true)

            try {
                geocoderRef.current.geocode(
                    { address: addr, language: 'fa' },
                    (results, status) => {
                        if (seq !== reqSeq.current) return // ignore stale
                        setIsLoading(false)

                        if (status !== 'OK' || !results?.[0]?.geometry) return

                        const loc = results[0].geometry.location
                        const newLocation = { lat: loc.lat(), lng: loc.lng() }

                        setMarkerPosition(newLocation)
                        setAddress(formatAddress(results[0].address_components))
                    }
                )
            } catch {
                if (seq === reqSeq.current) setIsLoading(false)
            }
        },
        [formatAddress, locale]
    )

    const reverseGeocode = useCallback(
        async (lat: number, lng: number) => {
            if (!geocoderRef.current) return
            const seq = ++reqSeq.current
            setIsLoading(true)

            try {
                geocoderRef.current.geocode(
                    { location: { lat, lng }, language: locale },
                    (results, status) => {
                        if (seq !== reqSeq.current) return // ignore stale
                        setIsLoading(false)

                        if (status === 'OK' && results?.[0]) {
                            setAddress(
                                formatAddress(results[0].address_components)
                            )
                            return
                        }
                        setAddress(t('address-not-found'))
                    }
                )
            } catch (e) {
                if (seq === reqSeq.current) {
                    setIsLoading(false)
                    setAddress(t('address-error'))
                }
            }
        },
        [formatAddress, locale, t]
    )

    const fetchPredictions = useCallback((value: string) => {
        if (!autocompleteServiceRef.current) return

        autocompleteServiceRef.current.getPlacePredictions(
            {
                input: value,
                // Optional: bias to the selected city/country if you have it.
                // componentRestrictions: { country: 'af' },
            },
            (predictions) => setSuggestions(predictions ?? [])
        )
    }, [])

    const handleSearchChange = useCallback(
        (value: string) => {
            setAddress(value)

            if (!hasGoogleReady || !autocompleteServiceRef.current) {
                setSuggestions([])
                return
            }

            if (debounceTimer.current)
                window.clearTimeout(debounceTimer.current)

            if (value.trim().length < 2) {
                setSuggestions([])
                return
            }

            // Debounce to reduce API calls
            debounceTimer.current = window.setTimeout(() => {
                fetchPredictions(value.trim())
            }, 220)
        },
        [fetchPredictions, hasGoogleReady]
    )

    const handleSuggestionClick = useCallback(
        (prediction: google.maps.places.AutocompletePrediction) => {
            const placeId = prediction?.place_id
            if (!placeId) return

            setSuggestions([])

            // Prefer Places details for a better formatted name, fall back to Geocoder
            const ps = placesServiceRef.current
            if (ps) {
                const seq = ++reqSeq.current
                setIsLoading(true)

                ps.getDetails(
                    {
                        placeId,
                        fields: ['geometry', 'address_components', 'name'],
                        language: locale,
                    } as any,
                    (place, status) => {
                        if (seq !== reqSeq.current) return
                        setIsLoading(false)

                        if (
                            status ===
                                google.maps.places.PlacesServiceStatus.OK &&
                            place?.geometry?.location
                        ) {
                            const loc = place.geometry.location
                            const newLocation = {
                                lat: loc.lat(),
                                lng: loc.lng(),
                            }
                            setMarkerPosition(newLocation)
                            setAddress(
                                formatAddress(
                                    place.address_components ?? [],
                                    place.name ?? prediction.description
                                )
                            )
                            return
                        }

                        // fallback to geocode by placeId
                        geocoderRef.current?.geocode(
                            { placeId, language: locale },
                            (results, st) => {
                                if (seq !== reqSeq.current) return
                                if (st === 'OK' && results?.[0]?.geometry) {
                                    const loc = results[0].geometry.location
                                    const newLocation = {
                                        lat: loc.lat(),
                                        lng: loc.lng(),
                                    }
                                    setMarkerPosition(newLocation)
                                    setAddress(
                                        formatAddress(
                                            results[0].address_components,
                                            prediction.description
                                        )
                                    )
                                }
                            }
                        )
                    }
                )

                return
            }

            geocoderRef.current?.geocode(
                { placeId, language: locale },
                (results, status) => {
                    if (status === 'OK' && results?.[0]?.geometry) {
                        const loc = results[0].geometry.location
                        const newLocation = { lat: loc.lat(), lng: loc.lng() }
                        setMarkerPosition(newLocation)
                        setAddress(
                            formatAddress(
                                results[0].address_components,
                                prediction.description
                            )
                        )
                    }
                }
            )
        },
        [formatAddress, locale]
    )

    const handleSave = useCallback(() => {
        onChangeValue?.({ location: markerPosition, address })
    }, [address, markerPosition, onChangeValue])

    // Sync defaults (when they change)
    useEffect(() => {
        if (defaultLocation) setMarkerPosition(defaultLocation)
        if (defaultAddress !== undefined) setAddress(defaultAddress)
    }, [defaultAddress, defaultLocation])

    // If only defaultAddress is provided, geocode it once google is ready
    useEffect(() => {
        if (!hasGoogleReady) return
        if (defaultLocation) return
        if (!defaultAddress?.trim()) return

        geocodeByAddress(defaultAddress.trim())
    }, [defaultAddress, defaultLocation, geocodeByAddress, hasGoogleReady])

    // Cleanup debounce timer
    useEffect(() => {
        return () => {
            if (debounceTimer.current)
                window.clearTimeout(debounceTimer.current)
        }
    }, [])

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
                    // was pointer-events-none (which prevents typing). make it usable.
                    className="w-full border-0 p-0 text-base duration-200 focus:border-2 focus:p-2"
                    onChange={(e) => handleSearchChange(e.currentTarget.value)}
                    value={address}
                    dir={rtl ? 'rtl' : 'ltr'}
                    aria-label={t('map-pin-placeholder')}
                    autoComplete="off"
                    inputMode="text"
                />

                {isLoading && (
                    <div className="pointer-events-none absolute end-2 top-1/2 -translate-y-1/2 text-xs text-grayscale-600">
                        {
                            t(
                                'loading'
                            ) /* add this key or replace with a static string */
                        }
                    </div>
                )}

                {suggestions.length > 0 && (
                    <ul
                        className="absolute z-10 mt-1 max-h-56 w-full overflow-y-auto rounded-md border bg-white shadow-lg"
                        role="listbox"
                        aria-label="address suggestions"
                    >
                        {suggestions.map((s) => (
                            <li
                                key={s.place_id}
                                className="cursor-pointer p-2 text-sm hover:bg-gray-100"
                                onMouseDown={(e) => {
                                    // prevent input blur before click registers
                                    e.preventDefault()
                                    handleSuggestionClick(s)
                                }}
                                role="option"
                            >
                                {s.description}
                            </li>
                        ))}
                    </ul>
                )}

                {!hasGoogleReady && (
                    <p className="mt-2 text-xs text-grayscale-600">
                        {t('map-loading') /* add this key or replace */}
                    </p>
                )}
            </div>

            <div className="h-full min-h-64 w-full">
                <CityBoundMap
                    city={city}
                    apiKey={GOOGLE_MAPS_API_KEY}
                    className="h-[100%] w-[100%]"
                    initialPosition={markerPosition}
                    onLocationSelect={(location) => {
                        // guard against partial
                        const lat = location?.lat
                        const lng = location?.lng
                        if (
                            typeof lat === 'number' &&
                            typeof lng === 'number'
                        ) {
                            setMarkerPosition({ lat, lng })
                            // if CityBoundMap doesn't provide a good address, reverse geocode
                            mutateAsync({
                                lat: lat,
                                long: lng,
                            }).then((res) => {
                                if (res?.result?.address)
                                    setAddress(res?.result?.address)
                            })
                            // if (location?.address?.trim()) {
                            //   setAddress(location.address)
                            // } else {
                            //   reverseGeocode(lat, lng)
                            // }
                        } else {
                            setMarkerPosition(undefined)
                        }
                        setSuggestions([])
                    }}
                />
            </div>

            <p className="text-sm font-semibold text-grayscale-700">
                {t('address-shipment')}
            </p>

            <div className="flex items-center gap-3 bg-white py-3">
                <Button type="button" variant="outline" onClick={backHandle}>
                    {t('back')}
                </Button>

                <Button
                    type="button"
                    variant="default"
                    onClick={handleSave}
                    disabled={!markerPosition}
                >
                    {t('save-information')}
                </Button>
            </div>
        </div>
    )
}
