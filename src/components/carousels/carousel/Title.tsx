import { Link } from '@/navigation'
import React from 'react'

type Props = { title?: string; url?: string; subTitle?: string }

export default function Title({ title, url, subTitle }: Props) {
    return (
        <div className="mb-4 flex items-center justify-between text-black lg:mb-7">
            <div>
                <p className="text-xl font-bold capitalize leading-tight lg:text-[2rem]">
                    {title}
                </p>
                {subTitle && (
                    <p className="text-lg text-[#595D62]">{subTitle}</p>
                )}
            </div>
            {url && (
                <Link
                    // @ts-expect-error
                    href={url}
                    className="text-base font-medium underline-offset-4 hover:underline lg:text-2xl"
                >
                    View all
                </Link>
            )}
        </div>
    )
}
