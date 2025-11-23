'use client'
import { useQuery } from '@tanstack/react-query'
import { ProductPLP } from '../productList/getProductList'
import { Response } from '../types'
import fetchWithAuthWithoutTranslate from '../fetchWithAuth/fetchWithAuth&WithoutTranslate'

export type TTrendingProductProps = {
    categoryId?: string
    locale?: string
    offset?: number
    size?: number
}

export type TTrendingProductResult = {
    data: ProductPLP[]
    title: string
    description: string
    typeName: string
    viewAll: {
        exist: boolean
        url: string
    }
}

export const trendingProductApi = async ({
    categoryId,
    locale,
    offset = 0,
    size = 20,
}: TTrendingProductProps): Promise<Response<TTrendingProductResult>> => {
    return fetchWithAuthWithoutTranslate(
        `/v1/market/trending-products?offset=${offset}&size=${size}&categoryId=${categoryId}`,
        {
            headers: locale ? { 'Accept-Language': locale } : {},
            next: { revalidate: 2 * 60 },
        }
    ).then((r) => r.json())
}

export default function useProductTrending({
    categoryId,
    locale,
}: TTrendingProductProps) {
    return useQuery({
        queryKey: ['trending-products', categoryId, locale],
        queryFn: () => trendingProductApi({ categoryId, locale }),
        enabled: !!categoryId,
        retry: 1,
    })
}
