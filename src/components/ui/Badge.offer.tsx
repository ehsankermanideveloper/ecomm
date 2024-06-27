import React from 'react'

type Props = {
    discount: number
}

export default function BadgeOffer(props: Props) {
    return (
        <div className="flex h-6 items-center justify-center truncate rounded-lg bg-[#F02D3A] px-1.5 text-xs font-medium text-white">
            {props.discount}% off
        </div>
    )
}
