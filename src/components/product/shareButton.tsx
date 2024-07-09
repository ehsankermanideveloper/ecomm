'use client'
import { cn } from '@/lib/utils'
import { Share } from 'iconsax-react'
import React, { useState } from 'react'

type Props = {
    className?: string
}
export default function ShareButton({ className }: Props) {
    const [status, setStatus] = useState(false)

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
            <Share className="aspect-square w-5 text-black lg:w-6" />
        </button>
    )
}
