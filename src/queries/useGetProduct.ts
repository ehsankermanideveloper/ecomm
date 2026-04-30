import { getCustomerCityIdFromCookie } from '@/feature/customerCity'
import { useQuery } from '@tanstack/react-query'
import fetchWithAuthWithoutTranslate from './fetchWithAuth/fetchWithAuth&WithoutTranslate'

const getProductBySlug = async (slug: string, sortCityId?: string) => {
    const effectiveSortCityId = sortCityId ?? getCustomerCityIdFromCookie()
    const sortCityParam = effectiveSortCityId ? `?sortCityId=${encodeURIComponent(effectiveSortCityId)}` : ''
    const response = await fetchWithAuthWithoutTranslate(
        `/v1/market/product/by-slug/${slug}${sortCityParam}`
    )
    return response.json()
}

export default function useGetProduct(slug: string, sortCityId?: string) {
    const effectiveSortCityId = sortCityId ?? getCustomerCityIdFromCookie()
    return useQuery({
        queryKey: ['productId', { slug, sortCityId: effectiveSortCityId }],
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        queryFn: async () => getProductBySlug(slug, effectiveSortCityId),
        enabled: !!slug,
    })
}
