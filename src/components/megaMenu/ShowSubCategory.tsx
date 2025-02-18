import type { FC } from 'react'
import ShowSubCategoryItems, { MenuItem } from './ShowSubCategoryItems'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'
import Link from 'next/link'
import { useParams } from 'next/navigation'

const ShowSubCategory: FC<MenuTreeCategoriesItemType> = ({
    children,
    id,
    name,
    slug,
}) => {
    const { locale } = useParams()
    return (
        <ul key={id} className="flex flex-col justify-start w-full h-full gap-3">
                <li key={name} className="text-base font-semibold text-[#000]">
            <Link className='h-full w-full' href={`/${locale}/search/${slug}`}>
                    {name}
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
