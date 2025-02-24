import { Link } from '@/navigation'
import type { FC } from 'react'
import { MenubarItem } from '../ui/menubar'

export type MenuItem = {
    name?: string
    slug?: string
    id?: string
}

const ShowSubCategoryItems: FC<MenuItem> = ({ id, name, slug }) => {
    return (
        <Link
            // @ts-expect-error
            href={`/search/${slug}`}
            className="lin text-sm font-light text-[#46474a]"
        >
            <MenubarItem className="cursor-pointer">{name}</MenubarItem>
        </Link>
    )
}
export default ShowSubCategoryItems
