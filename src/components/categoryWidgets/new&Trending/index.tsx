import type { FC } from 'react'
import Image from 'next/image'

interface NewTrendingProps {}

const NewTrending: FC<NewTrendingProps> = ({}) => {
    return (
        <div className="grid grid-cols-12 grid-rows-4 gap-2 lg:gap-4">
             <Image
                   loading="lazy"
                className="col-span-12 row-span-4 h-full w-full rounded-xl lg:col-span-8 lg:row-span-4"
                src={'/images/category/new1.png'}
                alt=""
                priority={false}
                width={880}
                height={432}
            />

             <Image
                   loading="lazy"
                className="col-span-9 row-span-4 h-full w-full rounded-xl lg:col-span-4 lg:row-span-3"
                src={'/images/category/new2.png'}
                alt=""
                priority={false}
                width={384}
                height={320}
            />
            <p className="col-span-3 row-span-4 flex flex-wrap items-center justify-center gap-8 rounded-[0.625rem] bg-[#0a4492] text-base font-black text-[#fff] lg:col-span-4 lg:row-span-1 lg:text-[2rem]">
                New & Trending
            </p>
        </div>
    )
}
export default NewTrending
