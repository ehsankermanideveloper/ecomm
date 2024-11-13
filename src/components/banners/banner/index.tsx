import { cn } from '@/lib/utils'
import Image from 'next/image'
import { Link } from '@/navigation'
import React, { ReactNode } from 'react'

type Props = {
    image: string
    url: string
    'title-content': ReactNode
    'btn-content'?: ReactNode
    classTitle?: string
    className?: string
    classImage?: string
    classBtn?: string
    classContent?: string
}
export default function Banner(props: Props) {
    return (
        <Link
            // @ts-expect-error
            href={props?.url}
            className={cn('relative block flex-grow', props?.className)}
        >
            <img
                src={props?.image}
                alt=""
                className={cn('h-full w-full', props?.classImage)}
            />

            {false && (
                <div
                    className={cn(
                        'absolute inset-5 z-10 flex flex-col text-black lg:inset-x-10',
                        props?.classContent
                    )}
                >
                    <div
                        className={cn(
                            `text-sm font-black leading-none lg:text-[2rem] lg:leading-tight`,
                            props?.classTitle
                        )}
                    >
                        {props['title-content']}
                    </div>

                    <Link
                        // @ts-expect-error
                        href={props?.url}
                        className={cn(
                            'mt-4 text-xs font-medium underline lg:mt-0 lg:text-base',
                            props?.classBtn
                        )}
                    >
                        {props['btn-content'] ?? 'Shop Now'}
                    </Link>
                </div>
            )}
        </Link>
    )
}
