const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

import { Product } from '@/components/productList'
import searchProduct from '@/queries/search/searchProduct'
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'

type Result = {
    category: any
    filters: any
    products: Product[]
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
        queryFn: async ({ pageParam }): Promise<ProductListDataType> => {
            const offset = pageParam
            return await searchProduct({ q, offset, size })
        },
        initialPageParam: 0,
        getPreviousPageParam: (firstPage) =>
            firstPage?.pagination?.currentPage - 1,
        getNextPageParam: (lastPage) =>
            lastPage ? lastPage?.pagination?.currentPage + 1 : null,
        placeholderData: keepPreviousData,
    })
}
