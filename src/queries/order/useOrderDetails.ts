import { useEffect, useState } from 'react'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { ResultOrder } from './type'

export default function useOrderDetails(code: string) {
    const [result, setResult] = useState<ResultOrder>()
    const [success, setSuccess] = useState<boolean | null>(null)
    const [loading, setLoading] = useState<boolean>(false)

    useEffect(() => {
        setLoading(true)

        fetchWithAuth(`/orders/${code}`)
            .then((r) => r.json())
            .then((res) => {
                setResult(res?.result || [])
                setSuccess(res?.success || false)
            })
            .catch((error) => {
                console.error('Error fetching orders:', error)
                setSuccess(false)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [])

    return { success, loading, result }
}
