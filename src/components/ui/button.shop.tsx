import Link from 'next/link'
import React from 'react'

type Props = {
    url: string
}
export default function ButtonShop(props: Props) {
    return (
        <Link
            href={props.url}
            className="text-base font-medium leading-tight text-black underline underline-offset-2"
        >
            Shop Now
        </Link>
    )
}
