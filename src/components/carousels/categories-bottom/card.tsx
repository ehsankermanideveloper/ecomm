// import Image from '@/components/image'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import Image from 'next/image'
import React, { useId } from 'react'

type Props = {
    id: string
    gallery: string[]
    title: string
}

export default function Card({ id, gallery, title }: Props) {
    const idKey = useId()
    return (
        <Link
            // @ts-expect-error
            href={`/category/${id}`}
            className="flex flex-col items-center gap-6 rounded-[1.25rem] bg-gray-50 p-2 lg:p-4"
        >
            <p className="text-center text-sm font-semibold text-grayscale-950 lg:text-lg">
                {title}
            </p>
            <div className="relative grid h-full w-full grid-cols-2 gap-3">
                {gallery.map((image, i) => (
                    <div
                        key={idKey + i}
                        className="flex flex-col items-center gap-2"
                    >
                        <Image
                            priority={false}
                            src={image}
                            alt={``}
                            width={320}
                            height={320}
                            className="aspect-[136/120] w-full rounded-xl"
                        />
                        <span className="max-md:line-clamp-1">{title}</span>
                    </div>
                ))}
            </div>
        </Link>
    )
}
