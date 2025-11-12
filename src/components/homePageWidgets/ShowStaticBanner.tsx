'use client'
import useResponsive from '@/lib/useResponsive'
import Image from 'next/image'
import React from 'react'
import ContainerPrimary from '../containers/primary'
import { cn } from '@/lib/utils'
import Title from './Title'
import { Link } from '@/navigation'
import { StaticImport } from 'next/dist/shared/lib/get-img-props'

type ShowStaticBannerProps = {
    className?: string
    img: string | StaticImport
    imgMobile: string | StaticImport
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
    const { isDesktop } = useResponsive()

    const imgSrc = isDesktop ? img : imgMobile
    const width = isDesktop ? 1400 : 1200
    const height = isDesktop ? 230 : 900

    return (
        <ContainerPrimary className={cn('', className)}>
            <Link href={href as any} className="h-full">
                {title && <Title title={title} />}
                <Image
                    alt=""
                    src={imgSrc}
                    width={width}
                    height={height}
                    className="h-full w-full rounded-2xl"
                />
            </Link>
        </ContainerPrimary>
    )
}
