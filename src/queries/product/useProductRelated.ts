import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default function useProductRelated(slug?: string) {
    return useQuery({
        queryKey: ['related-products', slug],
        queryFn: () => {
            if (!slug) {
                return Promise.reject(new Error('Slug is required'))
            }
            return fetchWithAuth(
                `/market/related-products/by-category/${slug}`
            ).then((r) => r.json())
        },
        enabled: !!slug,
        retry: 1,
    })
}
