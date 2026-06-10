'use client'
const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import type { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'

/** Canonical PLP types (single source of truth; avoids duplicate ProductPLP shapes). */
export { FieldTypeEnum } from '@/queries/productList/getProductList'
export type {
    AttributesType,
    BrandsType,
    CategoryType,
    Cities,
    FilterPrice,
    PriceRangeType,
    ProductPLP,
    ResultPLP,
    SortOptionItem,
} from '@/queries/productList/getProductList'

interface IStoreProductList {
    query?: string
    q?: string
    storeId?: string
    sort?: string
}

export const useGetProductList = ({
    query,
    storeId,
    sort,
    q,
}: IStoreProductList) => {
    const data = useInfiniteQuery({
        queryKey: ['store product', query, storeId, sort, q],

        queryFn: async ({ pageParam }): Promise<Response<ResultPLP>> => {
            const response = await fetchWithAuth(
                `/v1/search/global?storeId=${storeId}&size=${size}&offset=${pageParam}${query ? '&' + query : ''}${q ? '&q=' + q : ''}`
            )
            return await response.json()
        },
        enabled: !!storeId,
        refetchOnWindowFocus: false,
        staleTime: 1000 * 60 * 10,
        placeholderData: keepPreviousData,
        refetchOnMount: false,
        initialPageParam: 0,
        getPreviousPageParam: (firstPage) =>
            firstPage?.pagination?.currentPage || 1 - 1,
        getNextPageParam: (lastPage) =>
            lastPage &&
            lastPage.pagination &&
            lastPage.pagination.currentPage !== undefined
                ? lastPage.pagination.currentPage + 1
                : null,
    })

    return data
}
