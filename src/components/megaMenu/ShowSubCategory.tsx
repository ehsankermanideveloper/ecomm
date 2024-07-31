import type { FC } from 'react'
import ShowSubCategoryItems, { MenuItem } from './ShowSubCategoryItems'
import { Link } from '@/navigation'
export type SubCategoryItem = {
    name: string
    slug: string
    id: string
    children: [] | MenuItem[]
}

const ShowSubCategory: FC<SubCategoryItem> = ({ children, id, name, slug }) => {
    return (
        <ul key={name} className="flex flex-col gap-3">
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
