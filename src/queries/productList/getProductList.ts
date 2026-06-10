'use client'
const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

import { useCustomerCityId } from '@/feature/customerCity'
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Price, Response } from '../types'

export enum FieldTypeEnum {
    SELECT = 'select',
    BUTTON_SELECT = 'buttonSelect',
    LIST = 'list',
    CHECKBOX = 'checkbox',
    COLOR = 'color',
    TEXT = 'text',
    INT_NUMBER = 'intNumber',
    REAL_NUMBER = 'realNumber',
    IMAGE = 'image',
    RADIO = 'radio',
}
export type Cities = {
    id: string
    name: string
}

export type ProductPLP = {
    activeStoreCount?: number
    storeName?: string
    name?: string
    title?: string
    image?: {
        id: string
        link: string
        altText?: string | null
    }
    productName?: string
    productCode?: string
    cities?: Cities[]
    productModel?: string
    productId?: string
    slug: string
    instanceCount?: string
    salesCount?: string
    colorOptions?: string[]
    productInstanceIds?: string[]
    gallery?: {
        url: string
        fileId: string
        priority?: number
        altText: null | string
    }[]
    viewsCount?: string
    review?: {
        avg: number
        count: number
    }
    formattedPrice?: {
        min: Price
        max: Price
        fixed: Price
        afterDiscount?:
            | null
            | string
            | {
                  value: number | string
                  currency: { symbol: string; name: string }
              }
        discount?:
            | null
            | string
            | {
                  amount: string | number
                  id: string
                  precent: number
                  maxUsagePerUser: number
              }
    }
    totalPrice?: string
    createdAt?: string
    categoryId?: string
    rn?: string
    wishList: {
        favorite: boolean
    }
    maxDiscount?: {
        amount: string
        precent: number
    }
}

export type CategoryType = {
    name: string
    priority: number
    description: string
    slug: string
    hierarchyCategories: {
        id: string
        name: string
        slug: string
        description: string
        type: string
        priority: number
        parentId: string | null
        image: {
            id: string
            link: string
            altText?: string | null
        }
        icon: {
            id: string
            link: string
            altText?: string | null
        }
    }[]
}
export type AttributesType = {
    id: string
    name: string
    fieldName: string
    helpText?: string
    type: FieldTypeEnum | string
    affectPrice?: boolean
    options: {
        id: string
        name: string
        value: string
        priority?: number
    }[]
}
export type FilterPrice = {
    value: number
    currency: {
        name: string
        symbol: string
    }
}

export type BrandsType = {
    id: string
    name: string
    title: string
    description: string
    code: string
    value: string
    showBrandInTitle?: boolean
}
export type PriceRangeType = {
    max: FilterPrice
    min: FilterPrice
}

export type SortOptionItem = {
    id: string | number
    name: string
}
export type ResultPLP = {
    category: CategoryType
    filters: {
        cities?: Cities[]
        brands?: BrandsType[]
        attributes?: AttributesType[]
        priceRange?: PriceRangeType
    }
    products: ProductPLP[]
    sort: {
        current: string | number
    }
    sortOptions: SortOptionItem[]
}

export const useGetProductList = ({
    query,
    slug,
    sort,
    sortCityId,
}: {
    query?: string
    slug?: string
    sort?: string
    sortCityId?: string
}) => {
    const customerCityId = useCustomerCityId()
    const effectiveSortCityId = sortCityId ?? customerCityId
    const sortCityParam = effectiveSortCityId
        ? `&sortCityId=${encodeURIComponent(effectiveSortCityId)}`
        : ''
    const data = useInfiniteQuery({
        queryKey: ['productList', query, slug, sort, effectiveSortCityId],

        queryFn: async ({ pageParam }): Promise<Response<ResultPLP>> => {
            const response = await fetchWithAuth(
                `/v1/market/by-category/${slug}?${query}&size=${size}&offset=${pageParam}${sortCityParam}${sort ? '&sort=' + sort : ''}`
            )
            return await response.json()
        },
        enabled: !!slug,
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
