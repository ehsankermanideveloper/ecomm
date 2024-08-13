const apiUrl = process.env.NEXT_PUBLIC_BASE_URL
const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

import { Product } from '@/components/productList'
import { useInfiniteQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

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

export const useGetProductList = ({ query, slug }) => {
    return useInfiniteQuery({
        queryKey: ['productList', query, slug],
        queryFn: async ({ pageParam }): Promise<ProductListDataType> => {
            const response = await fetchWithAuth(
                `${apiUrl}/market/by-category/${slug}?${query}&size=${size}&offset=${pageParam}`
            )
            return await response.json()
        },
        initialPageParam: 0,
        getPreviousPageParam: (firstPage) =>
            firstPage.pagination?.currentPage - 1,
        getNextPageParam: (lastPage) =>
            lastPage?.pagination?.currentPage + 1 ?? null,
    })
}
