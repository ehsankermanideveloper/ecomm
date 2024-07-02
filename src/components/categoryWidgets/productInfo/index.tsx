import Image from 'next/image'
import Link from 'next/link'
import type { FC } from 'react'

interface indexProps {}

const index: FC<indexProps> = ({}) => {
    return (
        <div className="flex flex-row justify-between bg-[#F5F5F7] p-16 ">
            <section className="flex flex-col items-start justify-center gap-4">
                <span className="text-[32px] font-bold text-[#000] text-start text-wrap max-w-[435px]">
                    Get up to $165 toward a new Apple Watch.
                </span>
                <span className="text-lg font-normal text-[#595d62] text-start text-wrap max-w-[435px]" >
                    With Apple Trade In, just give us your eligible Apple Watch
                    and get credit for a new one. It’s good for you and
                    the planet.
                </span>
                <Link
                    href={'#'}
                    className="text-base font-medium text-[#OOO] underline"
                >
                    Shop New
                </Link>
            </section>
            <Image
                src={'/images/category/productInfo.png'}
                width={558}
                height={370}
                alt=""
            />
        </div>
    )
}
export default index
