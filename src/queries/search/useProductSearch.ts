const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

import searchProduct from '@/queries/search/searchProduct'
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { ProductPLP, ResultPLP } from '../productList/getProductList'
import { Response } from '../types'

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

export default function useProductSearch(q: string) {
    return useInfiniteQuery({
        queryKey: ['productSearch', q],
        queryFn: async ({ pageParam }): Promise<Response<ResultPLP>> => {
            const offset = pageParam
            return await searchProduct({ q, offset, size })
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
    })
}
