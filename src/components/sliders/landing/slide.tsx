import React from 'react'
import ButtonShop from '../../ui/button.shop'
import { Link } from '@/navigation'

type Props = {
    title: string
    subTitle: string
    image: string
    url: string
}
export default function Slide({ image, url, title, subTitle }: Props) {
    return (
        <Link
            // @ts-expect-error
            href={url ?? ''}
            className="relative flex h-[12.5rem] w-full items-center overflow-hidden rounded-[1.25rem] bg-cover bg-center bg-no-repeat duration-300 lg:h-[21rem]"
            style={{
                backgroundImage: `url(${image})`,
            }}
        >
            {false && (
                <div className="ms-5 text-white lg:ms-28">
                    <p className="text-sm font-medium lg:text-[2rem] lg:leading-tight">
                        {subTitle}
                    </p>
                    <p className="text-2xl font-bold lg:text-[4rem] lg:leading-tight">
                        {title}
                    </p>

                    <ButtonShop url={url} className="text-white" />
                </div>
            )}
        </Link>
    )
}
