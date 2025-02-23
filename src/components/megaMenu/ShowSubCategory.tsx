import type { FC } from 'react'
import ShowSubCategoryItems, { MenuItem } from './ShowSubCategoryItems'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { MenubarItem } from '../ui/menubar'

const ShowSubCategory: FC<MenuTreeCategoriesItemType> = ({
    children,
    id,
    name,
    slug,
}) => {
    const { locale } = useParams()
    return (
        <ul
            key={id}
            className="flex h-full w-full flex-col justify-start gap-3"
        >
            <li key={name} className="text-base font-semibold text-[#000]">
                <Link
                    className="h-full w-full"
                    href={`/${locale}/search/${slug}`}
                >
                    <MenubarItem className="cursor-pointer">{name}</MenubarItem>
                </Link>
            </li>

            {children?.map((item) => (
                <li key={item?.id}>
                    <ShowSubCategoryItems {...item} />
                </li>
            ))}
        </ul>
    )
}
export default ShowSubCategory
