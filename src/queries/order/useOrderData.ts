import { useQuery } from '@tanstack/react-query'
import { Orders, Pagination, ResultOrder } from './type'
import api from '@/lib/api'
import { useEffect, useState } from 'react'
import { getSession } from '@/utils/session'

export default function useOrderData(): Orders {
    const [accessToken, setAccessToken] = useState<string>()

    const headers = accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {}

    const [result, setResult] = useState<ResultOrder[]>()
    const [success, setSuccess] = useState<boolean>()
    const [pagination, setPagination] = useState<Pagination>()

    const { data } = useQuery({
        queryKey: ['orders'],
        queryFn: async (): Promise<Orders> =>
            await api('/orders?offset=0&size=20', {
                headers,
            }),
    })

    useEffect(() => {
        getSession().then((res) => {
            setAccessToken(res?.accessToken)
        })
    }, [accessToken])

    useEffect(() => {
        setResult(data?.result)
        setSuccess(data?.success)
        setPagination(data?.pagination)
    }, [data])

    return { result, success, pagination }
}
