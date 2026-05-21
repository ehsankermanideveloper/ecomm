import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { Locale } from '@/i18n/routing';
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
        alt?: string
    }
    children?: MenuTreeCategoriesItemType[]
}

export const getCategoryTree = async (
    locale?: Locale
): Promise<Response<MenuTreeCategoriesItemType[]>> => {
    return await fetchWithAuth('/v1/categories/tree', {
        next: { revalidate: 60 * 60 * 24 },
    },locale).then((r) => r.json())
}

export default function useMegaCategories(locale?: Locale) {
    return useQuery({
        queryKey: ['megaCategories', locale],
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        queryFn: async () => await getCategoryTree(locale),
    })
}
