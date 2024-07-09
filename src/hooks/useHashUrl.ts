import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function useHashUrl() {
    const [hashName, setHashName] = useState<string>()

    const params = useParams()

    useEffect(() => {
        setHashName(window.location.hash)
    }, [params])

    return hashName
}
