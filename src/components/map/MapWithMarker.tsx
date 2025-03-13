import React, { useState, useRef, useCallback, useEffect } from 'react'
import {
    GoogleMap,
    useLoadScript,
    Marker,
    Autocomplete,
} from '@react-google-maps/api'

// Define the type for the component props
interface MapWithSearchProps {
    apiKey?: string // Google Maps API key
    defaultCenter?: google.maps.LatLngLiteral // Default center of the map
    defaultZoom?: number // Default zoom level
    mapContainerStyle?: React.CSSProperties // Style for the map container
    inputValue: string // Value of the search input (controlled by parent)
    onInputChange: (value: string) => void // Callback for input change
    onSuggestionsChange?: (
        suggestions: google.maps.places.AutocompletePrediction[]
    ) => void // Callback for suggestions
}

// Default props
const defaultProps: Partial<MapWithSearchProps> = {
    defaultCenter: { lat: 37.7749, lng: -122.4194 }, // San Francisco
    defaultZoom: 12,
    mapContainerStyle: {
        width: '100%',
        height: '400px',
    },
}

const libraries: ('places' | 'drawing' | 'geometry' | 'visualization')[] = [
    'places',
]

const MapWithSearch: React.FC<MapWithSearchProps> = (props) => {
    const {
        apiKey,
        defaultCenter,
        defaultZoom,
        mapContainerStyle,
        inputValue,
        onInputChange,
        onSuggestionsChange,
    } = { ...defaultProps, ...props }

    const { isLoaded, loadError } = useLoadScript({
        googleMapsApiKey: (process.env.NEXT_PUBLIC_GOOGLE_API_MAP ||
            apiKey) as string,
        libraries,
    })

    const [markerPosition, setMarkerPosition] =
        useState<google.maps.LatLngLiteral>(defaultCenter!)
    const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null)

    const onLoad = useCallback(
        (autocomplete: google.maps.places.Autocomplete) => {
            autocompleteRef.current = autocomplete

            // Listen for place changes
            autocomplete.addListener('place_changed', () => {
                const place = autocomplete.getPlace()
                if (place.geometry?.location) {
                    const newPosition = {
                        lat: place.geometry.location.lat(),
                        lng: place.geometry.location.lng(),
                    }
                    setMarkerPosition(newPosition)

                    // Update input value with the selected place's description
                    onInputChange(place.formatted_address || '')
                }
            })
        },
        [onInputChange]
    )

    const onMapClick = (event: google.maps.MapMouseEvent) => {
        if (event.latLng) {
            setMarkerPosition({
                lat: event.latLng.lat(),
                lng: event.latLng.lng(),
            })
        }
    }

    // Notify parent of suggestions when input value changes
    useEffect(() => {
        if (autocompleteRef.current && onSuggestionsChange) {
            const service = new google.maps.places.AutocompleteService()
            const request = {
                input: inputValue, // Use the input value from props
            }

            service.getPlacePredictions(request, (predictions, status) => {
                if (
                    status === google.maps.places.PlacesServiceStatus.OK &&
                    predictions
                ) {
                    onSuggestionsChange(predictions)
                } else {
                    onSuggestionsChange([])
                }
            })
        }
    }, [inputValue, onSuggestionsChange]) // Trigger when inputValue changes

    if (loadError) return <div>Error loading maps</div>
    if (!isLoaded) return <div>Loading Maps...</div>

    return (
        <div>
            <Autocomplete onLoad={onLoad}>
                <div></div>
            </Autocomplete>
            <GoogleMap
                mapContainerStyle={mapContainerStyle}
                zoom={defaultZoom}
                center={markerPosition}
                onClick={onMapClick}
            >
                <Marker position={markerPosition} />
            </GoogleMap>
        </div>
    )
}

export default MapWithSearch
