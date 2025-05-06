import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from './fetchWithAuth/fetchWithAuth'

export default function useGetProduct(id: string, slug: string) {
    return useQuery({
        queryKey: ['productId', { id, slug }],
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        queryFn: async () => {
            return await fetchWithAuth(`/v1/market/product/${id}/${slug}`).then(
                (r) => r.json()
            )
        },
        enabled: !!(id && slug),
    })
}
