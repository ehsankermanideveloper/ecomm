import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
export type MenuTreeCategoriesItemType = {
    id?: string
    name?: string
    slug?: string
    description?: string
    type?: string
    priority?: number
    parentId?: string
    isFeatured?: boolean
    galleries?: [
        {
            id: string
            file: {
                link: string
            }
        },
    ]
    icon?: {
        id: string
        link: string
    }
    image?: {
        id: string
        link: string
    }
    children?: MenuTreeCategoriesItemType[]
}

export default function useMegaCategories() {
    return useQuery({
        queryKey: ['megaCategories'],
        queryFn: async (): Promise<Response<MenuTreeCategoriesItemType[]>> => {
            return await fetchWithAuth('/categories/tree').then((r) => r.json())
        },
    })
}
