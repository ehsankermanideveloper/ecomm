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
                   loading="lazy"
                alt={title}
                src={image}
                priority={false}
                width={612}
                height={314}
                className="h-full w-full rounded-xl"
            />
            <span className="text-base font-bold text-[#3a3335] lg:mt-3 lg:text-2xl">
                {title}
            </span>
            <span className="text-xs font-normal text-[#595d62] lg:mt-2 lg:text-lg">
                {description}
            </span>
            <Link
                className="text-[0.5rem] font-medium text-[#000] underline lg:mt-4 lg:text-base"
                // @ts-expect-error
                href={url}
            >
                Shop Now
            </Link>
        </div>
    )
}
export default Cart
