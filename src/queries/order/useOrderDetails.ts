import api from '@/lib/api'
import { getSession } from '@/utils/session'
import { useEffect, useState } from 'react'
import { ResultOrder, ResultOrderDetails } from './type'

export default function useOrderDetails(code: string) {
    const [token, setToken] = useState<string | null>(null)
    const [result, setResult] = useState<ResultOrder>()
    const [success, setSuccess] = useState<boolean | null>(null)
    const [loading, setLoading] = useState<boolean>(false)

    useEffect(() => {
        getSession().then((res) => setToken(res?.accessToken))
    }, [])

    useEffect(() => {
        if (!token) return

        setLoading(true)

        const headers = { Authorization: `Bearer ${token}` }

        api(`/orders/${code}`, { headers })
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
    }, [token])

    return { success, loading, result }
}
