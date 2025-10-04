'use client'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import React from 'react'
import ContainerPrimary from '../containers/primary'
import Title from './Title'

type SlideItem = {
    id?: string | number
    img: string
    alt?: string
    href?: string
    caption?: {
        title?: string
        subtitle?: string
        ctaLabel?: string
        ctaHref?: string
    }
}

type CategoriesPromotionalStaticBannerProps = {
    data: SlideItem[]
    className?: string
    title?: string
}

export default function CategoriesPromotionalStaticBanner({
    data,
    title,
    className,
}: CategoriesPromotionalStaticBannerProps) {
    return (
        <ContainerPrimary className={cn('grid grid-cols-12 gap-5', className)}>
            {title && <Title title={title} />}
            {data?.map((image, index) => (
                <Image
                    className="col-span-12 rounded-2xl lg:col-span-6"
                    width={1000}
                    height={500}
                    key={image?.id}
                    alt={image?.alt || `Categories Promotional Banner ${index}`}
                    src={image?.img}
                />
            ))}
        </ContainerPrimary>
    )
}
