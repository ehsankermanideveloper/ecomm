const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

import { ResultPLP } from '@/queries/productList/getProductList'
import { useInfiniteQuery } from '@tanstack/react-query'
import { Response } from '@/queries/types'

export type ProductListDataType = Response<ResultPLP>

import { getCustomerCityIdFromCookie } from '@/feature/customerCity'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'

type Props = {
    slug?: string
    offset?: number
    size?: string
    sort?: string
    sortCityId?: string
    query?: string
}

export const getProductsByBrandSlug = async ({
    offset,
    query,
    size,
    sort,
    sortCityId,
    slug,
}: Props): Promise<Response<ResultPLP>> => {
    const effectiveSortCityId = sortCityId ?? getCustomerCityIdFromCookie()
    const sortCityParam = effectiveSortCityId
        ? `&sortCityId=${encodeURIComponent(effectiveSortCityId)}`
        : ''
    const o = `offset=${offset ?? 0}`
    const s = `&size=${size ?? 20}`

    const sor = sort ? '&sort=' + sort : ''

    let searchUrl = `/v1/brands/products/slug/${slug}?${query}${o}${s}${sortCityParam}${sor}${slug}`

    return fetchWithAuth(searchUrl).then((r) => r.json())
}

export default function useBrandSearch({
    slug,
    sort,
    offset,
    query,
    size,
    sortCityId,
}: Props) {
    return useInfiniteQuery<ProductListDataType>({
        queryKey: ['brand by slug', { sort, slug, query }],
        queryFn: async ({ pageParam }): Promise<ProductListDataType> => {
            const offset = Number(pageParam ?? 0)
            return await getProductsByBrandSlug({
                offset,
                slug,
                size,
                sort,
                sortCityId,
                query,
            })
        },

        initialPageParam: 0,
        getPreviousPageParam: (firstPage) =>
            (firstPage?.pagination?.currentPage ?? 1) - 1,
        getNextPageParam: (lastPage) =>
            lastPage &&
            lastPage.pagination &&
            lastPage.pagination.currentPage !== undefined
                ? lastPage.pagination.currentPage + 1
                : null,

        enabled: !!slug,
    })
}
