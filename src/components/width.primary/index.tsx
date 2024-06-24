import React from 'react'
import { Children } from '@/_types'

export default function WidthPrimary(props: Children) {
    return (
        <div className="mx-auto w-full max-w-[82rem] px-5 xl:px-0">
            {props.children}
        </div>
    )
}
