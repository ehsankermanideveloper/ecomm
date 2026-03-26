const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

import { searchProduct } from '@/queries/search/searchProduct'
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { ProductPLP } from '../productList/getProductList'

type Result = {
    category: any
    filters: any
    products: ProductPLP[]
    sort: {}
    sortOptions: { id: number }[]
}

export type ProductListDataType = {
    result: Result
    pagination: { total: number; currentPage: number }
    success: boolean
}

export default function useProductSearch({
    slug,
    q,
    url,
    query,
    sort,
    keyword,
    enabled = true,
}: {
    slug?:string,
    q: string | null
    url: string | null
    query: string
    sort?: string
    keyword?: string
    enabled?: boolean
}) {
    return useInfiniteQuery({

        queryKey: ['productSearch', { q, query, url, sort, keyword }],
        queryFn: async ({ pageParam }) => {
            const offset = pageParam
            return await searchProduct({
                q,
                query,
                offset,
                size,
                sort,
                keyword,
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
        placeholderData: keepPreviousData,
        enabled,
    })
}
