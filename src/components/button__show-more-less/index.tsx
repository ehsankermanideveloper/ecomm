'use client'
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
    const [showMore, setShowMore] = useState(true)

    return (
        <button
            type="button"
            className="mx-auto mt-8 flex h-14 w-60 items-center justify-center gap-1 rounded-lg bg-white text-lg font-semibold text-[#3E5D66]"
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
                    <ArrowDown2 size="24" variant="Outline" />
                </>
            ) : (
                <>
                    Show Less
                    <ArrowUp2 size="24" variant="Outline" />
                </>
            )}
        </button>
    )
}
