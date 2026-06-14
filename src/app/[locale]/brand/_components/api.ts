const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

import { ResultPLP } from '@/queries/productList/getProductList'
import { useInfiniteQuery } from '@tanstack/react-query'
import { Response } from '@/queries/types'

export type ProductListDataType = Response<ResultPLP>

import { getCustomerCityIdFromCookie } from '@/feature/customerCity'
import { encodeSlugForApi } from '@/lib/normalizeRouteSlug'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'

type Props = {
    slug?: string
    offset?: number
    size?: string
    sort?: string
    sortCityId?: string
    query?: string
    initialData?: Response<ResultPLP>
}

export const getProductsByBrandSlug = async ({
    offset,
    query,
    size,
    sort,
    sortCityId,
    slug,
}: Omit<Props, 'initialData'>): Promise<Response<ResultPLP>> => {
    const effectiveSortCityId = sortCityId ?? getCustomerCityIdFromCookie()
    const sortCityParam = effectiveSortCityId
        ? `&sortCityId=${encodeURIComponent(effectiveSortCityId)}`
        : ''
    const listSize = size ?? process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE ?? '20'
    const baseParams = new URLSearchParams({
        offset: String(offset ?? 0),
        size: String(listSize),
    })
    if (sort) baseParams.set('sort', sort)
    const queryPrefix = query ? `${query}&` : ''
    const searchUrl = `/v1/brands/products/slug/${encodeSlugForApi(slug!)}?${queryPrefix}${baseParams.toString()}${sortCityParam}`

    return fetchWithAuth(searchUrl).then((r) => r.json())
}

const ONE_DAY_MS = 24 * 60 * 60 * 1000

export default function useBrandSearch({
    slug,
    sort,
    offset,
    query,
    size,
    sortCityId,
    initialData,
}: Props) {
    const hasServerFirstPage = Boolean(initialData?.result)

    return useInfiniteQuery<ProductListDataType>({
        queryKey: ['brand by slug', { sort, slug, query,sortCityId,size }],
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
        initialData: hasServerFirstPage
            ? { pages: [initialData!], pageParams: [0] }
            : undefined,
        staleTime: hasServerFirstPage ? ONE_DAY_MS : 0,
        refetchOnMount: !hasServerFirstPage,
        refetchOnWindowFocus: false,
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
