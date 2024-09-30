import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'
import { Response } from '../types'

export type MenuCategoriesResultType = {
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

export default function useMenuCategories() {
    return useQuery({
        queryKey: ['Menu Categories'],
        queryFn: async (): Promise<Response<MenuCategoriesResultType[]>> => {
            return await api('/categories/featured')
        },
    })
}
