import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

type Props = {
    image: string
    url: string
    title: string
    'title-width'?: string
}
export default function Banner(props: Props) {
    return (
        <div className="relative">
            <img src={props.image} alt={props.title} />

            <div className="absolute start-5 top-5 z-10 text-black lg:start-10">
                <p
                    className={`text-sm font-black lg:text-[2rem] lg:leading-tight`}
                    style={{ maxWidth: props['title-width'] ?? 'auto' }}
                >
                    {props.title}
                </p>
                <Link
                    href={props.url}
                    className="text-[0.5rem] font-medium underline lg:text-base"
                >
                    Shop Now
                </Link>
            </div>
        </div>
    )
}
