'use client'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'
import CategoryMobile from './CategoryMobile'

export default function CategoryPage({
    categories,
}: {
    categories: MenuTreeCategoriesItemType[]
}) {
    return <CategoryMobile categories={categories} />
}
