import Image from 'next/image'
import { Link } from '@/navigation'
import React from 'react'

type Props = {
    id: string
    image: string
    name: string
    price: string
    discount: { value: number; type: string }
}

export default function Card({ id, image, discount, name, price }: Props) {
    return (
        <Link
            // @ts-expect-error
            href={`/category/${id}`}
            className="relative flex flex-col items-center gap-4"
        >
            <div className="absolute -end-1 z-10 flex flex-col items-start justify-start rounded-[0.625rem] bg-[#f02d3a] px-2 py-1 text-[#fff]">
                <span className="text-xs font-black lg:text-base">
                    {discount.value}%
                </span>
                <span className="text-[0.5rem] font-medium lg:text-xs">
                    off
                </span>
            </div>
            <div className="relative flex aspect-square w-24 items-center justify-center rounded-full bg-[#EDF6FF] lg:w-36">
                 <Image
                   loading="lazy"
                    src={image}
                    alt={name}
                    priority={false}
                    width={96}
                    height={96}
                    className="aspect-square w-16 duration-200 lg:w-24"
                />
            </div>
            <p className="flex w-full flex-col justify-center text-center text-base font-medium text-black lg:text-xl">
                <span>{name}</span>
                <span>{price}</span>
            </p>
        </Link>
    )
}
