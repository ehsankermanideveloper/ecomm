import Image from '@/components/image'
import { Link } from '@/navigation'
import React from 'react'

type Props = {
    id: string
    gallery: string[]
    title: string
}

export default function Card({ id, gallery, title }: Props) {
    return (
        <Link
            // @ts-expect-error
            href={`/category/${id}`}
            className="flex flex-col items-center rounded-[1.25rem] bg-[#EDEDED] p-2 lg:p-4"
        >
            <div className="relative grid h-full w-full grid-cols-2 gap-0.5 bg-white">
                {gallery.map((image, j) => (
                    <div
                        key={`cate-b--${j}`}
                        className={`bg-[#EDEDED] ${j <= 1 ? 'pb-2 lg:pb-4' : 'pt-2 lg:pt-4'} ${(j + 1) % 2 == 0 ? 'ps-2 lg:ps-4' : 'pe-2 lg:pe-4'}`}
                    >
                        <Image
                                        priority={false}
                                        src={image}
                            alt={``}
                            width={320}
                            height={320}
                            className="h-full w-full rounded-xl"
                        />
                    </div>
                ))}
            </div>
            <p className="mt-6 text-center text-sm font-medium text-black lg:text-2xl">
                {title}
            </p>
        </Link>
    )
}
