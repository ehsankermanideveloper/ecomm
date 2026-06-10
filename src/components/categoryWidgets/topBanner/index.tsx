import Image from 'next/image'
import { Link } from '@/navigation'
import type { FC } from 'react'

interface TopBannerProps {}

const TopBanner: FC<TopBannerProps> = ({}) => {
    return (
        <div className="grid grid-cols-12 grid-rows-12 justify-between gap-2 lg:grid-rows-3 lg:gap-6">
             <Image
                   loading="lazy"
                className="col-span-3 row-span-3 hidden w-full rounded-xl lg:inline-block"
                src={'/images/category/image1.png'}
                priority={false}
                alt=""
                width={310}
                height={370}
            />
            <section className="col-span-12 row-span-6 flex w-full flex-col items-center justify-center gap-4 rounded-xl bg-[#cddbf6] text-sm font-normal text-[#000] lg:col-span-6 lg:row-span-3 lg:text-lg">
                <span className="">Free Assembly summer drop</span>
                <span className="text-2xl font-bold lg:text-[2rem]">
                    Free-spirited everydays
                </span>
                <span className="text-[#595d62]">
                    Styled on Brianne Howey & Tyler James Williams.
                </span>
                <Link
                    // @ts-expect-error
                    href={'#'}
                    className="underline"
                >
                    Shop Now
                </Link>
            </section>
             <Image
                   loading="lazy"
                className="col-span-6 row-span-6 w-full rounded-xl lg:hidden"
                src={'/images/category/image1.png'}
                priority={false}
                alt=""
                width={310}
                height={370}
            />

             <Image
                   loading="lazy"
                src={'/images/category/image2.png'}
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
