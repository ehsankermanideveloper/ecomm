import Link from 'next/link'
import React from 'react'

type Props = {
    id: string
    gallery: string[]
    title: string
}

export default function Card({ id, gallery, title }: Props) {
    return (
        <Link
            href={`/categories/${id}`}
            className="flex flex-col items-center rounded-[1.25rem] bg-[#EDEDED] p-4"
        >
            <div className="relative grid grid-cols-2 gap-0.5 bg-white">
                {gallery.map((image, j) => (
                    <div
                        key={`cate-b--${j}`}
                        className={`bg-[#EDEDED] ${j <= 1 ? 'pb-4' : 'pt-4'} ${(j + 1) % 2 == 0 ? 'ps-4' : 'pe-4'}`}
                    >
                        <img src={image} alt={``} className="rounded-xl" />
                    </div>
                ))}
            </div>
            <p className="mt-6 text-center text-sm font-medium text-black lg:text-2xl">
                {title}
            </p>
        </Link>
    )
}
