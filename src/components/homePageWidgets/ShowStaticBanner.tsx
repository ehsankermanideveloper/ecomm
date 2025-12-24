import Image from 'next/image'
import ContainerPrimary from '../containers/primary'

import { Link } from '@/navigation'
import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import { Skeleton } from '../ui/skeleton'
import Title from './Title'

type ShowStaticBannerProps = {
    isMobile: boolean
    className?: string
    img?: string | StaticImport
    imgMobile?: string | StaticImport
    title?: string
    alt?: string
    href?: string
}
export default function ShowStaticBanner({
    img,
    isMobile,
    imgMobile,
    className,
    title,
    href,
    alt,
}: ShowStaticBannerProps) {
    const imgSrc = (!isMobile ? img : imgMobile ?? img) as string | StaticImport
    const width = !isMobile ? 1400 : 1200
    const height = !isMobile ? 230 : 900

    
    if (!isMobile)
        return (
            <ContainerPrimary className={className}>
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

    return (
        <ContainerPrimary className={className}>
            <Link href={(href ?? '') as any} className="h-full w-full">
                {title && <Title title={title} />}
                <Image
                    alt={`${alt ?? title}`}
                    src={imgSrc}
                    width={width}
                    height={height}
                    className="h-full w-full rounded-xl object-cover lg:rounded-2xl"
                    unoptimized={
                        typeof imgSrc === 'string' && imgSrc.includes('.svg')
                    }
                />
            </Link>
        </ContainerPrimary>
    )
}

export function ShowStaticBannerLoading({ isMobile }: ShowStaticBannerProps) {
    const width = !isMobile ? 1400 : '100%'
    const height = !isMobile ? 230 : '230px'

    return (
        <ContainerPrimary className='max-w-[1400px] mx-auto '>
            <Skeleton style={{ width, height }} />
        </ContainerPrimary>
    )
}
