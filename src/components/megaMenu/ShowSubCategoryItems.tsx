import { Link } from '@/navigation'
import type { FC } from 'react'

export type MenuItem = {
    name: string
    url: string
    id: string
}

const ShowSubCategoryItems: FC<MenuItem> = ({ id, name, url }) => {
    return (
        <Link
            href={`/search/${name}`}
            className="lin text-sm font-light text-[#46474a]"
        >
            {name}
        </Link>
    )
}
export default ShowSubCategoryItems
