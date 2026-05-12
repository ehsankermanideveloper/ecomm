import Image from 'next/image'
import { Link } from '@/navigation'
import type { FC } from 'react'

interface TopBannerProps {}

const TopBanner: FC<TopBannerProps> = ({}) => {
    return (
        <div className="hidden grid-cols-12 grid-rows-12 justify-between gap-2 opacity-30 lg:grid lg:grid-rows-3 lg:gap-6">
             <Image
                   loading="lazy"
                className="col-span-3 row-span-3 hidden w-full rounded-xl lg:inline-block"
                src={'/images/productList/banner1.png'}
                priority={false}
                alt=""
                width={310}
                height={370}
            />

            <section className="col-span-12 row-span-6 flex w-full flex-col items-center justify-center gap-4 rounded-xl bg-[#cddbf6] text-sm font-normal text-[#000] lg:col-span-6 lg:row-span-3 lg:text-lg">
                <span className="text-2xl font-bold lg:text-[2rem]">
                    The Spring It List
                </span>
                <span className="text-[#595d62]/30">
                    The hottest trends you need right now.
                </span>
            </section>
             <Image
                   loading="lazy"
                className="col-span-6 row-span-6 w-full rounded-xl lg:hidden"
                src={'/images/productList/banner1.png'}
                priority={false}
                alt=""
                width={310}
                height={370}
            />

             <Image
                   loading="lazy"
                src={'/images/productList/banner2.png'}
                className="col-span-6 row-span-6 w-full rounded-xl lg:col-span-3 lg:row-span-3"
                priority={false}
                alt=""
                width={310}
                height={370}
            />
        </div>
    )
}
export default TopBanner
