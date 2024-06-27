import Link from 'next/link'
import React from 'react'

type Props = { title?: string; url?: string }

export default function Title({ title, url }: Props) {
    return (
        <div className="mb-4 flex items-center justify-between text-black lg:mb-7">
            <p className="text-xl font-bold leading-tight lg:text-[2rem]">
                {title}
            </p>
            <Link href={url} className="text-base font-medium lg:text-2xl">
                View all
            </Link>
        </div>
    )
}
