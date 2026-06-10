import Image from 'next/image'
import { Link } from '@/navigation'
import React from 'react'

export type CardProps = {
    id: string
    image: string
    title: string
}

export default function Card({ id, image, title }: CardProps) {
    return (
        <Link
            // @ts-expect-error
            href={`/category/${id}`}
            className="flex flex-col items-center gap-4"
        >
            <div className="relative flex aspect-square w-24 items-center justify-center rounded-full bg-[#EDF6FF] duration-200 lg:w-36 lg:bg-[#EDF6FF]">
                 <Image
                   loading="lazy"
                    src={image}
                    alt={title}
                    priority={false}
                    width={96}
                    height={96}
                    className="aspect-square w-16 duration-200 lg:w-24"
                />
            </div>
            <p className="w-[10ch] text-center text-sm font-medium text-black lg:text-xl">
                {title}
            </p>
        </Link>
    )
}
