import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { useMutation } from '@tanstack/react-query'
import { Response } from '@/queries/types'
import { toast } from 'react-toastify'

type ReverseGeocodeProps = {
    lat: number
    long: number
    cityId?: string
}

type ReverseGeocodeResult = {
    address: string
    location: {
        country: {
            name: string
            id: string
        }
        state: {
            name: string
            id: string
        }
        city: {
            name: string
            id: string
            zipCode: number
        }
    }
}

const getAddressAPI = async ({
    lat,
    long,
    cityId,
}: ReverseGeocodeProps): Promise<Response<ReverseGeocodeResult>> => {
    const response = await fetchWithAuth(
        `/v1/locations/maps/lat-lng?lat=${lat}&long=${long}${cityId ? '&cityId=' + cityId : ''}`
    )

    return response.json()
}

export default function useMapReverseGeocode() {
    return useMutation({
        mutationFn: getAddressAPI,
        onSuccess: (data) => {
            if (data?.snackbar?.message) toast.error(data?.snackbar?.message)
        },
    })
}
