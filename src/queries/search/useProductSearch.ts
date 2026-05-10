const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

import { searchProduct } from '@/queries/search/searchProduct'
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { ResultPLP } from '../productList/getProductList'
import { Response } from '../types'

export type ProductListDataType = Response<ResultPLP>

export default function useProductSearch({
    q,
    url,
    query,
    sort,
    keyword,
    discounted,
    enabled = true,
}: {
    slug?: string
    q: string | null
    url?: string | null
    query: string
    sort?: string
    keyword?: string | null
    discounted?: string
    enabled?: boolean
}) {
    const normalizedUrl = url ?? null
    const normalizedKeyword = keyword?.trim() ? keyword : null

    return useInfiniteQuery<ProductListDataType>({
        queryKey: [
            'productSearch',
            {
                q,
                query,
                url: normalizedUrl,
                sort,
                keyword: normalizedKeyword,
                discounted,
            },
        ],
        queryFn: async ({ pageParam }): Promise<ProductListDataType> => {
            const offset = Number(pageParam ?? 0)
            return await searchProduct({
                q,
                query,
                offset,
                size,
                sort,
                url: normalizedUrl,
                keyword: normalizedKeyword ?? undefined,
                discounted,
            })
        },

        initialPageParam: 0,
        getPreviousPageParam: (firstPage) =>
            (firstPage?.pagination?.currentPage ?? 1) - 1,
        placeholderData: keepPreviousData,
        getNextPageParam: (lastPage) =>
            lastPage &&
            lastPage.pagination &&
            lastPage.pagination.currentPage !== undefined
                ? lastPage.pagination.currentPage + 1
                : null,

        enabled,
    })
}
