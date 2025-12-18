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
    img?: string | StaticImport
    imgMobile?: string | StaticImport
    title?: string
    alt?: string
    href?: string
}
export default function ShowStaticBanner({
    img,
    imgMobile,
    className,
    title,
    href,
    alt,
}: ShowStaticBannerProps) {
    const { isDesktop } = useResponsive()

    const imgSrc = (isDesktop ? img : imgMobile ?? img) as string | StaticImport
    const width = isDesktop ? 1400 : 1200
    const height = isDesktop ? 230 : 900
    if (isDesktop)
        return (
            <ContainerPrimary className={cn(className)}>
                <Link
                    href={(href ?? '') as any}
                    className="relative inline-block h-full w-full"
                >
                    {title && <Title title={title} />}
                    <Image
                        alt={`${alt ?? title}`}
                        src={imgSrc}
                        width={width}
                        height={height}
                        className="h-full w-full rounded-xl object-cover lg:rounded-2xl"
                        unoptimized={
                            typeof imgSrc === 'string' &&
                            imgSrc.includes('.svg')
                        }
                    />
                </Link>
            </ContainerPrimary>
        )

         return null
    // return (
    //     <ContainerPrimary className={cn(className)}>
    //         <Link href={(href ?? '') as any} className="h-full w-full">
    //             {title && <Title title={title} />}
    //             <Image
    //                 alt={`${alt ?? title}`}
    //                 src={imgSrc}
    //                 width={width}
    //                 height={height}
    //                 className="h-full w-full rounded-xl object-cover lg:rounded-2xl"
    //                 unoptimized={
    //                     typeof imgSrc === 'string' && imgSrc.includes('.svg')
    //                 }
    //             />
    //         </Link>
    //     </ContainerPrimary>
    // )
}
