'use client'
import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { ProductPLP } from '../productList/getProductList'
import { Response } from '../types'
import fetchWithAuthWithoutTranslate from '../fetchWithAuth/fetchWithAuth&WithoutTranslate'

export type RelatedProductProps = {
    categorySlug?: string
    productId?: string
    locale?: string
    onlySimilar?: boolean
}

export type RelatedProductResult = {
    data: ProductPLP[]
    title: string
    description: string
    typeName: string
    viewAll: {
        exist: boolean
        url: string
    }
}

export const relatedProductApi = async ({
    categorySlug,
    productId,
    onlySimilar = false,
    locale,
}: RelatedProductProps): Promise<Response<RelatedProductResult>> => {
    return fetchWithAuthWithoutTranslate(
        `/v1/market/related-products/by-category/${categorySlug}?productId=${productId}&onlySimilar=${onlySimilar}`,
        {
            headers: locale ? { 'Accept-Language': locale } : {},
            next: { revalidate: 2 * 60 },
        }
    ).then((r) => r.json())
}

export default function useProductRelated({
    productId,
    categorySlug,
    onlySimilar,
    locale,
}: RelatedProductProps) {
    return useQuery({
        queryKey: [
            'related-products',
            categorySlug,
            productId,
            onlySimilar,
            locale,
        ],
        queryFn: () =>
            relatedProductApi({ categorySlug, productId, onlySimilar, locale }),
        enabled: !!(categorySlug && productId),
        retry: 1,
    })
}
