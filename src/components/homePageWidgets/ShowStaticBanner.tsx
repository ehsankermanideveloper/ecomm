'use client'
import useResponsive from '@/lib/useResponsive'
import Image from 'next/image'
import React from 'react'
import ContainerPrimary from '../containers/primary'
import { cn } from '@/lib/utils'
import Title from './Title'

type ShowStaticBannerProps = {
    className?: string
    img: string
    imgMobile: string
    title?: string
}
export default function ShowStaticBanner({
    img,
    imgMobile,
    className,
    title,
}: ShowStaticBannerProps) {
    const { isDesktop, isMobile, isTablet } = useResponsive()

    return (
        <ContainerPrimary className={cn('', className)}>
            {title && <Title title={title} />}
            {isDesktop ? (
                <Image
                    alt=""
                    src={img}
                    width={1440}
                    height={230}
                    className="w-full rounded-2xl"
                />
            ) : (
                <Image
                    alt=""
                    src={imgMobile}
                    width={400}
                    height={270}
                    className="w-full rounded-2xl"
                />
            )}
        </ContainerPrimary>
    )
}
