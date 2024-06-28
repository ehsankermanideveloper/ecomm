'use client'
import { Heart } from 'iconsax-react'
import React, { useState } from 'react'

type Props = {
    favorite?: boolean
}
export default function Favorite({ favorite }: Props) {
    const [status, setStatus] = useState(favorite)

    const handle = () => {
        setStatus(!status)
    }
    return (
        <button
            type="button"
            className="absolute end-2 top-2 z-10 flex aspect-square w-9 items-center justify-center rounded-full bg-white shadow-lg lg:w-12"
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
