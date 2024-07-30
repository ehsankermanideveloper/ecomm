'use client'
import React, { useEffect } from 'react'
import Breadcrumb from '../breadcrumb'
import FeatureInfo from './featureInfo'
import FeatureProtection from './featureProtection'
import FeatureSize from './featureSize'
import FeatureGroupSize from './featureGroupSize'
import FeatureColors from './featureColors'
import { Profile2User, ShieldTick } from 'iconsax-react'
import { Link } from '@/navigation'
import Banner from '../banner'

const breadcrumbData = [
    { title: 'Sub page', url: '/category/saving-3/kkkk' },
    { title: 'Sub page', url: '/product/saving-3/kkkk' },
]

const dataSize = {
    title: 'Clothing Size Group',
    guide: {
        name: 'size guide',
        url: '#',
    },
    data: [
        { name: 'XS', price: '', currecy: '', status: true },
        { name: 'S', price: '', currecy: '', status: false },
        { name: 'M', price: '', currecy: '', status: true },
        { name: 'L', price: '', currecy: '', status: false },
        { name: 'XL', price: '', currecy: '', status: false },
    ],
}

const dataGroupSize = {
    title: 'Clothing Size Group',
    guide: {
        name: 'size guide',
        url: '#',
    },
    data: [
        { name: 'Women', price: '36.00', currecy: '$', status: true },
        { name: `Women's plus`, price: '40.00', currecy: '$', status: false },
    ],
}

const dataColors = {
    title: 'Clothing Size Group',

    data: [
        { name: 'green', image: '', color: 'green', status: true },
        { name: 'red', image: '', color: 'red', status: false },
        { name: 'blue', image: '', color: 'blue', status: true },
    ],
}

type Props = {
    result?: any
}
export default function InformationsProduct({ result }: Props) {
    return (
        <div className="relative flex flex-1 flex-col gap-3">
            <div className="rounded-xl bg-bg-3 px-4 py-2">
                <Breadcrumb data={breadcrumbData} />
            </div>

            <div className="overflow-hidden rounded-xl bg-bg-3 py-3">
                <FeatureInfo />

                {false && <FeatureProtection />}

                <FeatureGroupSize {...dataGroupSize} />

                <FeatureSize {...dataSize} />

                <FeatureColors {...dataColors} />

                <div className="mt-5 flex items-center gap-2 px-4 text-lg text-black">
                    <Profile2User size="24" />
                    <span>
                        Members with Plus status get free online Shiping.
                    </span>
                </div>

                <div className="my-3 flex items-center gap-2 px-4 text-lg font-bold text-black">
                    <ShieldTick size="24" />
                    <span>Free 90-Day Returns</span>
                    <Link
                        href={`#`}
                        className="ms-4 font-normal underline underline-offset-2"
                    >
                        Details
                    </Link>
                </div>
            </div>

            <Banner
                image="/images/product/banner.png"
                url="#"
                title-content="Choose your style"
                className="h-auto"
                classImage="h-auto"
            />
        </div>
    )
}
