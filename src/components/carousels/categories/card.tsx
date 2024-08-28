import Image from 'next/image'
import { Link } from '@/navigation'
import React from 'react'

type Props = {
    slug: string
    image: string
    title: string
}

export default function Card({ slug, image, title }: Props) {
    return (
        <Link
            href={`/search/${slug}`}
            className="flex flex-col items-center gap-4"
        >
            <div className="relative flex aspect-square w-24 items-center justify-center rounded-full bg-[#FFEDEE] duration-200 lg:w-36 lg:bg-[#EDF6FF]">
                <Image
                    src={image}
                    alt={title}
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
