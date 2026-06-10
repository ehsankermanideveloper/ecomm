import Image from 'next/image'
import { Link } from '@/navigation'
import type { FC } from 'react'

interface CategoryContentProps {}

const CategoryContent: FC<CategoryContentProps> = ({}) => {
    return (
        <div className="flex w-full flex-col items-start gap-4 px-6 pt-8">
             <Image
                   loading="lazy"
                className="m-auto"
                src="/category/category1.png"
                priority={false}
                alt=""
                width={182}
                height={182}
            />
            <span className="flex flex-wrap items-start text-base font-semibold text-[#000]">
                1,000s of summer savings
            </span>
            <span className="text-sm font-normal text-[#46474a]">
                Get low prices on what you love!
            </span>
            <Link
                // @ts-expect-error
                href={'#'}
                className="text-sm font-medium text-[#000] underline"
            >
                Shop Now
            </Link>
        </div>
    )
}
export default CategoryContent
