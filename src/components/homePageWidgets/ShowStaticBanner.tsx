'use client'
import useResponsive from '@/lib/useResponsive'
import Image from 'next/image'
import React from 'react'
import ContainerPrimary from '../containers/primary'
import { cn } from '@/lib/utils'
import Title from './Title'
import { Link } from '@/navigation'

type ShowStaticBannerProps = {
    className?: string
    img: string
    imgMobile: string
    title?: string
    href?: string
}
export default function ShowStaticBanner({
    img,
    imgMobile,
    className,
    title,
    href,
}: ShowStaticBannerProps) {
    const { isDesktop, isMobile, isTablet } = useResponsive()

    return (
        <ContainerPrimary className={cn('', className)}>
            <Link
                //@ts-ignore
                href={href??'w-full'}
            >
                {title && <Title title={title} />}
                {isDesktop ? (
                    <Image
                        alt=""
                        src={img}
                        width={1400}
                        height={230}
                        className=" h-full rounded-2xl m-auto"
                    />
                ) : (
                    <Image
                        alt=""
                        src={imgMobile}
                        width={400}
                        height={270}
                        className="w-full rounded-xl"
                    />
                )}
            </Link>
        </ContainerPrimary>
    )
}
