import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default function useProductRelated({
    productId,
    categorySlug,
}: {
    categorySlug?: string
    productId?: string
}) {
    return useQuery({
        queryKey: ['related-products', categorySlug, productId],
        queryFn: () => {
            if (!categorySlug) {
                return Promise.reject(new Error('Slug is required'))
            }
            return fetchWithAuth(
                `/market/related-products/by-category/${categorySlug}?productId=${productId}`
            ).then((r) => r.json())
        },
        enabled: !!categorySlug,
        retry: 1,
    })
}
