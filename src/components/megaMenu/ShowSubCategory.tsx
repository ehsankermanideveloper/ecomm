import type { FC } from 'react'
import ShowSubCategoryItems, { MenuItem } from './ShowSubCategoryItems'
import { Link } from '@/navigation'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'




const ShowSubCategory: FC<MenuTreeCategoriesItemType> = ({ children, id, name, slug }) => {
    return (
        <ul key={id} className="flex w-full flex-col gap-3">
            <li key={name} className="text-base font-semibold text-[#000]">
                <Link href={`/search/${slug}`}>{name}</Link>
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
