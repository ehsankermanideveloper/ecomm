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
    const { isDesktop } = useResponsive()

    return (
        <ContainerPrimary className={cn('', className)}>
            <Link
                //@ts-ignore
                href={href ?? '#'}
            >
                {title && <Title title={title} />}
                {isDesktop ? (
                    <Image
                        alt=""
                        src={img}
                        width={1400}
                        height={230}
                        className="m-auto h-full rounded-2xl"
                    />
                ) : (
                    <Image
                        alt=""
                        src={imgMobile}
                        width={1200}
                        height={900}
                        loading="lazy"
                        className="w-full rounded-xl"
                    />
                )}
            </Link>
        </ContainerPrimary>
    )
}
