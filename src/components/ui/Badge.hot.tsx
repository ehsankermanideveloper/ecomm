import { Children } from '@/_types'
import React from 'react'

export default function BadgeHot(props: Children) {
    return (
        <div className="flex h-6 items-center justify-center rounded-lg bg-[#F02D3A] px-1.5 text-xs font-medium text-white">
            {props.children}
        </div>
    )
}
