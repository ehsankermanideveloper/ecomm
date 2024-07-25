import Image from 'next/image'
import { Link } from '@/navigation'
import type { FC } from 'react'

interface CategoryContentProps {}

const CategoryContent: FC<CategoryContentProps> = ({}) => {
    return (
        <div className="flex w-full flex-col gap-4 pt-8 px-6 items-start">
            <Image
            className='m-auto'
                src="/category/category1.png"
                alt=""
                width={182}
                height={182}
            />
            <span className="flex flex-wrap items-start text-base font-semibold text-[#000]">
                1,000s of summer savings
            </span>
            <span className='text-[#46474a] font-normal text-sm'>Get low prices on what you love!</span>
            <Link href={'#'} className='text-[#000] font-medium text-sm underline'>Shop Now</Link>
        </div>
    )
}
export default CategoryContent
