'use client'
import { Link } from '@/navigation'
import useMenuCategories from '@/queries/categories/useMenuCategories'
import type { FC } from 'react'

interface indexProps {}

const MobileFeaturedCategories: FC<indexProps> = ({}) => {
    const { data } = useMenuCategories()
    const menuItems = data?.result
    return (
        <ul className="scroll-0 flex h-12 w-full flex-row items-center justify-start gap-4 overflow-auto bg-primary-50 px-4 text-sm font-normal text-base-black">
            <Link href={'/'}>
                <li className="font-bold">Home</li>
            </Link>
            <div className="h-4 w-[0.125rem] bg-[#070707]" />
            {menuItems?.map((item) => (
                <Link
                    key={item?.name}
                    // @ts-expect-error
                    href={`/search/${item?.slug}`}
                >
                    <li className="w-max">{item?.name}</li>
                </Link>
            ))}
        </ul>
    )
}
export default MobileFeaturedCategories
