'use client'
import { cn } from '@/lib/utils'
import { Heart } from 'iconsax-react'
import React, { ButtonHTMLAttributes, useState } from 'react'

type Props = {
    favorite?: boolean
    className?: string
} & ButtonHTMLAttributes<HTMLButtonElement>
export default function ButtonFavorite({
    favorite,
    className,
    ...rest
}: Props) {
    const [status, setStatus] = useState(favorite)

    const handle = () => {
        setStatus(!status)
    }

    return (
        <button
            type="button"
            className={cn(
                'absolute end-2 top-2 z-10 aspect-square w-9 lg:w-12',
                className
            )}
            {...rest}
        >
            <div
                className="flex aspect-square w-full items-center justify-center rounded-full bg-white"
                style={{
                    boxShadow: '0px 4px 24px 0px #0000001A',
                }}
                onClick={handle}
            >
                <Heart
                    color={status ? '#F02D3A' : '#292D32'}
                    variant={status ? 'Bold' : 'Outline'}
                    className="aspect-square w-5 lg:w-6"
                />
            </div>
        </button>
    )
}
