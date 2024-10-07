import { useEffect, useState } from 'react'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Orders, Pagination, ResultOrder } from './type'

export default function useOrder(status: string): Orders {
    const [result, setResult] = useState<ResultOrder[]>([])
    const [success, setSuccess] = useState<boolean | null>(null)
    const [pagination, setPagination] = useState<Pagination | null>(null)
    const [loading, setLoading] = useState<boolean>(false)

    useEffect(() => {
        setLoading(true)
        fetchWithAuth(`/orders?offset=0&size=20&${status}`, {
            headers: {
                'Content-Type': 'application/json',
            },
        })
            .then((r) => r.json())
            .then((res) => {
                setResult(res?.result || [])
                setSuccess(res?.success || false)
                setPagination(res?.pagination || null)
            })
            .catch((error) => {
                console.error('Error fetching orders:', error)
                setSuccess(false)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [])

    return { result, success, pagination, loading }
}
