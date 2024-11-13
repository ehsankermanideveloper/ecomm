import Image from 'next/image'
import { Link } from '@/navigation'
import React from 'react'

type Props = {
    id: string
    image: string
    title: string
}

export default function Card({ id, image, title }: Props) {
    return (
        <Link
            // @ts-expect-error
            href={`/category/${id}`}
            className="flex flex-col items-center gap-4"
        >
            <div className="relative flex aspect-square w-24 items-center justify-center rounded-full bg-[#EDF6FF] duration-200 lg:w-36 lg:bg-[#EDF6FF]">
                <img
                    src={image}
                    alt={title}
                    className="max-w-[4.6875rem] lg:max-w-[6.25rem]"
                />
            </div>
            <p className="w-[10ch] text-center text-sm font-medium text-black lg:text-xl">
                {title}
            </p>
        </Link>
    )
}
