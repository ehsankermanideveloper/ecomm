import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default function useProductRelated({
    productId,
    slug,
}: {
    slug: string
    productId: string
}) {
    return useQuery({
        queryKey: ['related-products', slug, productId],
        queryFn: () => {
            if (!slug) {
                return Promise.reject(new Error('Slug is required'))
            }
            return fetchWithAuth(
                `/market/related-products/by-category/${slug}?productId=${productId}`
            ).then((r) => r.json())
        },
        enabled: !!slug,
        retry: 1,
    })
}
