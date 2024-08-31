import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import initialData from './data'


export default function useWidgets() {
    const [result, setResult] = useState<any[]>()
    const [status, setStatus] = useState<boolean>()

    const { data, error } = useQuery({
        queryKey: ['widgets'],
        queryFn: async () => await api('/market/widgets'),
        // initialData
    })

    useEffect(() => {
        if (data) {
            setResult(data.result)
            setStatus(data.status)
        }
    }, [data])

    return { result, status, error }
}
