import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'

export default function useProductRelated(slug?: string) {
    return useQuery({
        queryKey: ['related-products', slug],
        queryFn: () => {
            if (!slug) {
                return Promise.reject(new Error('Slug is required'))
            }
            return api(`/market/related-products/by-category/${slug}`)
        },
        enabled: !!slug,
        retry: 1,
    })
}
