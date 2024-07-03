import Image from 'next/image'
import Link from 'next/link'
import type { FC } from 'react'

export interface CartProps {
    image: string
    title: string
    description: string
    url: string
}

const Cart: FC<CartProps> = ({ description, image, title, url }) => {
    return (
        <div className='flex flex-col justify-start items-start w-full gap-0'>
            <Image
                alt={title}
                src={image}
                width={612}
                height={314}
                className="h-full w-full rounded-xl"
            />
            <span className='text-[#3a3335] font-bold text-2xl mt-3 '>{title}</span>
            <span className='text-[#595d62] text-lg font-normal mt-2'>{description}</span>
            <Link
                className="text-base font-medium text-[#000] underline mt-4"
                href={url}
            >
                Shop Now
            </Link>
        </div>
    )
}
export default Cart
