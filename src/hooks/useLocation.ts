import { Location } from '@/queries/addresses/addresses'
import { useState, useEffect } from 'react'

const useLocation = () => {
    const [location, setLocation] = useState<Location>({
        latitude: null,
        longitude: null,
    })
    const [error, setError] = useState<string | null>(null)

    const getLocation = () => {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        latitude: position?.coords?.latitude,
                        longitude: position.coords.longitude,
                    })
                },
                (error) => {
                    setError(error?.message)
                }
            )
        } else {
            setError('Geolocation not available')
        }
    }

    useEffect(() => {
        getLocation()
    }, [])

    const refetch = () => {
        getLocation()
    }

    return { location, error, refetch }
}

export default useLocation
