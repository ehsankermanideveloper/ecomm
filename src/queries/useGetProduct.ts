import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from './fetchWithAuth/fetchWithAuth'

export default function useGetProduct(id: string, slug: string) {
    return useQuery({
        queryKey: ['productId', id],
        queryFn: async () => {
            return await fetchWithAuth(`/market/product/${id}/${slug}`).then(
                (r) => r.json()
            )
        },
        enabled: !!(id && slug),
    })
}
