import { cn } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

type Props = {
    image: string
    url: string
    title: string
    classTitle?: string
    'url-text'?: string
    className?: string
    classImage?: string
}
export default function Banner(props: Props) {
    return (
        <div className={cn('relative block', props.className)}>
            <img
                src={props.image}
                alt={props.title}
                className={cn('w-full', props.classImage)}
            />

            <div className="absolute start-5 top-5 z-10 text-black lg:start-10">
                <div
                    className={cn(`text-sm font-black lg:text-[2rem] lg:leading-tight`,props.classTitle)}

                >
                    {props.title}
                </div>

                <Link
                    href={props.url}
                    className="text-[0.5rem] font-medium underline lg:text-base"
                >
                    {props['url-text'] ?? 'Shop Now'}
                </Link>
            </div>
        </div>
    )
}
