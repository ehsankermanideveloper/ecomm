import { useQuery } from '@tanstack/react-query'
import fetchWithAuthWithoutTranslate from './fetchWithAuth/fetchWithAuth&WithoutTranslate'

const getProductBySlug = async (slug: string) => {
    const response = await fetchWithAuthWithoutTranslate(
        `/v1/market/product/by-slug/${slug}`
    )
    return response.json()
}

export default function useGetProduct(slug: string) {
    return useQuery({
        queryKey: ['productId', { slug }],
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        queryFn: async () => getProductBySlug(slug),
        enabled: !!slug,
    })
}
