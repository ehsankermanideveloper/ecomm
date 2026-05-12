import Image from 'next/image'
import { Link } from '@/navigation'
import type { FC } from 'react'

interface indexProps {}

const index: FC<indexProps> = ({}) => {
    return (
        <div className="flex flex-row justify-between bg-[#F5F5F7] p-16">
            <section className="flex flex-col items-start justify-center gap-4">
                <span className="max-w-[27.1875rem] text-wrap text-start text-base font-bold text-[#000] lg:text-3xl">
                    Get up to $165 toward a new Apple Watch.
                </span>
                <span className="hidden max-w-[27.1875rem] text-wrap text-start font-normal text-[#595d62] lg:inline-block lg:text-lg">
                    With Apple Trade In, just give us your eligible Apple Watch
                    and get credit for a new one. It’s good for you and
                    the planet.
                </span>
                <Link
                    // @ts-expect-error
                    href={'#'}
                    className="text-xs font-medium text-[#OOO] underline lg:text-base"
                >
                    Shop New
                </Link>
            </section>

             <Image
                   loading="lazy"
                className="h-[5.875rem] w-[8.875rem] lg:h-[23.125rem] lg:w-[550.5rem]"
                src={'/images/category/productInfo.png'}
                priority={false}
                width={558}
                height={370}
                alt=""
            />
        </div>
    )
}
export default index
