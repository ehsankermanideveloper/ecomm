'use client'
import useLargeScreen from '@/hooks/useLargeScreen'
import { ArrowDown2, ArrowUp2 } from 'iconsax-react'
import React, { Dispatch, SetStateAction, useState } from 'react'

type Props = {
    setter: Dispatch<SetStateAction<number>>
    moreCount: number
    lessCount: number
}

export default function ButtonShowMoreLess({
    setter,
    moreCount,
    lessCount,
}: Props) {
    const largeScreen = useLargeScreen()
    const [showMore, setShowMore] = useState(true)

    return (
        <button
            type="button"
            className="mx-auto mt-8 flex h-9 w-32 items-center justify-center gap-1 rounded-lg bg-white text-xs font-semibold text-[#3E5D66] lg:h-14 lg:w-60 lg:text-lg"
            style={{ boxShadow: '0px 4px 40px 0px #10182826' }}
            onClick={() => {
                if (showMore) setter(moreCount)
                else setter(lessCount)
                setShowMore(!showMore)
            }}
        >
            {showMore ? (
                <>
                    Show More
                    <ArrowDown2
                        size={largeScreen ? 24 : 14}
                        variant="Outline"
                    />
                </>
            ) : (
                <>
                    Show Less
                    <ArrowUp2 size={largeScreen ? 24 : 14} variant="Outline" />
                </>
            )}
        </button>
    )
}
