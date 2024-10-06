import { useEffect, useMemo, useState } from 'react'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { OrderCountResult } from './type'

type OrderCount = {
    current: number
    delivered: number
    canceled: number
    returned: number
    placed: number
}

export default function useOrderCount(): OrderCount {
    const [result, setResult] = useState<OrderCountResult[]>([])
    const [success, setSuccess] = useState<boolean>(false)

    useEffect(() => {
        fetchWithAuth('/orders/status')
            .then((r) => r.json())
            .then((res) => {
                if (res?.success) {
                    setSuccess(true)
                    setResult(res.result)
                } else {
                    setSuccess(false)
                }
            })
            .catch((error) => {
                console.error('Error fetching order count:', error)
                setSuccess(false)
            })
    }, [])

    const counts = useMemo(() => {
        if (!success || !result)
            return {
                inProgress: 0,
                delivered: 0,
                canceled: 0,
                returned: 0,
                placed: 0,
            }

        const counts = {
            inProgress: 0,
            delivered: 0,
            canceled: 0,
            returned: 0,
            placed: 0,
        }

        result.forEach((item) => {
            if ([1, 3, 4, 7].includes(item.type))
                counts.inProgress += Number(item.count)
            if (item.type === 8) counts.delivered = Number(item.count)
            if (item.type === 5) counts.canceled = Number(item.count)
            if (item.type === 1) counts.placed = Number(item.count)
            // if (item.type === 'returned') counts.canceled = Number(item.count)
        })

        return counts
    }, [success, result])

    return {
        current: counts?.inProgress,
        delivered: counts?.delivered,
        canceled: counts?.canceled,
        returned: counts?.returned,
        placed: counts?.placed,
    }
}
