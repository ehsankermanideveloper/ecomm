import Image from 'next/image'
import { Link } from '@/navigation'
import type { FC } from 'react'

export interface CartProps {
    image: string
    title: string
    description: string
    url: string
}

const Cart: FC<CartProps> = ({ description, image, title, url }) => {
    return (
        <div className="flex w-full flex-col items-start justify-start gap-2 lg:gap-0">
            <Image
                alt={title}
                src={image}
                width={612}
                height={314}
                className="h-full w-full rounded-xl"
            />
            <span className="lg:mt-3 text-base font-bold text-[#3a3335] lg:text-2xl">
                {title}
            </span>
            <span className="lg:mt-2 text-xs font-normal text-[#595d62] lg:text-lg">
                {description}
            </span>
            <Link
                className="lg:mt-4 text-[8px] font-medium text-[#000] underline lg:text-base"
                href={url}
            >
                Shop Now
            </Link>
        </div>
    )
}
export default Cart
