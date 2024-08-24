import api from '@/lib/api'
import { getSession } from '@/utils/session'
import { useEffect, useState } from 'react'
import { Orders, Pagination, ResultOrder } from './type'

export default function useOrderCurrent(): Orders {
    const [token, setToken] = useState<string | null>(null)
    const [result, setResult] = useState<ResultOrder[]>([])
    const [success, setSuccess] = useState<boolean | null>(null)
    const [pagination, setPagination] = useState<Pagination | null>(null)
    const [loading, setLoading] = useState<boolean>(false)

    useEffect(() => {
        getSession().then((res) => setToken(res?.accessToken))
    }, [])

    useEffect(() => {
        if (!token) return

        setLoading(true)
        const headers = { Authorization: `Bearer ${token}` }
        api('/orders?offset=0&size=20&status[0]=3&status[1]=4&status[2]=7', {
            headers,
        })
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
    }, [token])

    return { result, success, pagination, loading }
}
