import { useMutation } from '@tanstack/react-query'

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_MAP as string
interface ReverseGeocodeProps {
    lat: number
    lng: number
}

export default function useMapReverseGeocode() {
    return useMutation({
        mutationFn: async ({ lat, lng }: ReverseGeocodeProps) => {
            try {
                const response = await fetch(
                    `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_MAPS_API_KEY}`
                )
                const data = await response.json()
                if (data?.status === 'OK' && data.results.length > 0) {
                    return data?.results[0].formatted_address
                } else {
                    return 'Address not found'
                }
            } catch (error) {
                return 'Error retrieving address'
            }
        },
    })
}
