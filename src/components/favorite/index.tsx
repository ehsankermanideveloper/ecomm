'use client'
import { cn } from '@/lib/utils'
import { Heart } from 'iconsax-react'
import React, { useState } from 'react'

type Props = {
    favorite?: boolean
    className?: string
}
export default function Favorite({ favorite, className }: Props) {
    const [status, setStatus] = useState(favorite)

    const handle = () => {
        setStatus(!status)
    }
    return (
        <button
            type="button"
            className={cn(
                'absolute end-2 top-2 z-10 flex aspect-square w-9 items-center justify-center rounded-full bg-white lg:w-12',
                className
            )}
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
        </button>
    )
}
