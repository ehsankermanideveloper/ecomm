import React from 'react'
import { getLocale } from 'next-intl/server'
import Breadcrumb from '@/components/breadcrumb'

export default function Product(props) {
    const { params } = props
    const locale = getLocale()

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    return (
        <div className="max-w-[1312px] m-auto w-full py-10 text-center">
            <Breadcrumb data={breadcrumbData} />
            {params.slug.map((item) => (
                <p key={item}>{decodeURI(item)}</p>
            ))}
            <p>{locale}</p>
        </div>
    )
}
