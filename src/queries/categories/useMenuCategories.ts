'use client'
import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type MenuCategoriesResultType = {
    id?: string
    name: string
    slug: string
    productTitlePattern: string
    description: string
    type: 'GROUP' | 'PRODUCT'
    isActive: boolean
    priority: 0
    parentId: {}
    authorId: string
    isFeatured: boolean
    minPrice: number
    maxPrice: number
}



export default function useFeaturedCategories() {
    return useQuery({
        queryKey: ['Menu Categories'],
        refetchOnMount:false,
        refetchOnWindowFocus:false,
        queryFn: async (): Promise<Response<MenuCategoriesResultType[]>> => {
            return await fetchWithAuth('/v1/categories/featured').then((r) =>
                r.json()
            )
        },
    })
}
