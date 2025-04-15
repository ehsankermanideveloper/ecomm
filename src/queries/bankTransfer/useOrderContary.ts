import { useQuery } from '@tanstack/react-query'
import getCountryFetch from './getCountryFetch'

export default function useOrderCountry(orderCode: string | undefined) {
    return useQuery({
        queryKey: ['countries', { orderCode }],
        queryFn: () => getCountryFetch(orderCode),
    })
}
