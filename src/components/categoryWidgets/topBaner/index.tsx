import Image from 'next/image'
import Link from 'next/link'
import type { FC } from 'react'

interface TopBannerProps {}

const TopBanner: FC<TopBannerProps> = ({}) => {
    return (
        <div className="flex flex-row gap-6 justify-between">
            <Image
            className='rounded-xl'
                src={'/images/category/image1.png'}
                alt=""
                width={310}
                height={370}
            />
            <section className="flex flex-col w-full justify-center gap-4 items-center text-lg font-normal text-[#000] bg-[#cddbf6] rounded-xl">
                <span className="">Free Assembly summer drop</span>
                <span className="text-[32px] font-bold">
                    Free-spirited everydays
                </span>
                <span className="text-[#595d62]">
                    Styled on Brianne Howey & Tyler James Williams.
                </span>
                <Link href={'#'} className="underline">
                    Shop Now
                </Link>
            </section>
            <Image
                src={'/images/category/image2.png'}
                className='rounded-xl'
                alt=""
                width={310}
                height={370}
            />
        </div>
    )
}
export default TopBanner
