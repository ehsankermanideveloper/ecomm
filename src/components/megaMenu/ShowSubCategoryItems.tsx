import { Link } from '@/navigation'
import type { FC } from 'react'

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
            {name}
        </Link>
    )
}
export default ShowSubCategoryItems
