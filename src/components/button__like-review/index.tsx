'use client'
import { Dislike, Like1 } from 'iconsax-react'
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'

type Props = {
    mode: 'like' | 'dislike'
    setter?: Dispatch<SetStateAction<number>>
}

export default function ButtonLikeReview({ setter, mode }: Props) {
    const [count, setCount] = useState(0)
    const [animate, setAnimate] = useState(false)

    useEffect(() => {
        setAnimate(true)

        if (setter) setter(count)

        setTimeout(() => {
            setAnimate(false)
        }, 200)
    }, [count])

    return (
        <div
            className={`flex min-w-16 items-center gap-2 font-semibold text-[#4F4F4F] ${animate ? 'scale-95' : 'scale-100'} duration-200`}
        >
            <button onClick={() => setCount((v) => v + 1)} className="">
                {mode === 'like' && <Like1 size="24" variant="Outline" />}
                {mode === 'dislike' && <Dislike size="24" variant="Outline" />}
            </button>

            <span>{count}</span>
        </div>
    )
}
