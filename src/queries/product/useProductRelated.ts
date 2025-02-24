import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { ProductPLP } from '../productList/getProductList'
import { Response } from '../types'

export type RelatedProductProps = {
    categorySlug?: string
    productId?: string
}

export type RelatedProductResult = ProductPLP[]

export const relatedProductApi = ({
    categorySlug,
    productId,
}: RelatedProductProps): Promise<Response<RelatedProductResult>> => {
    return fetchWithAuth(
        `/market/related-products/by-category/${categorySlug}?productId=${productId}`
    ).then((r) => r.json())
}

export default function useProductRelated({
    productId,
    categorySlug,
}: RelatedProductProps) {
    return useQuery({
        queryKey: ['related-products', categorySlug, productId],
        queryFn: () => relatedProductApi({ categorySlug, productId }),
        enabled: !!categorySlug,
        retry: 1,
    })
}
