import React from 'react'
import { getLocale } from 'next-intl/server'

export default function Category(props) {
    const { params } = props
    const locale = getLocale()
    return (
        <div className="py-10 text-center">
            {params.slug.map((item) => (
                <p key={item}>{decodeURI(item)}</p>
            ))}
            <p>{locale}</p>
        </div>
    )
}
