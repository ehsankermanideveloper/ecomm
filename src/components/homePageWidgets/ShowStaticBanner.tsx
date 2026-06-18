import { Link, parseHref } from '@/navigation'
import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Image from 'next/image'
import ContainerPrimary from '../containers/primary'
import { Skeleton } from '../ui/skeleton'
import Title from './Title'

type ShowStaticBannerProps = {
    className?: string
    img?: string | StaticImport
    imgMobile?: string | StaticImport
    title?: string
    alt?: string
    href?: string
    width?: number
    height?: number
}
export default function ShowStaticBanner({
    img,
    height,
    width,
    imgMobile,
    className,
    title,
    href,
    alt,
}: ShowStaticBannerProps) {
    // When a visible heading (`title`) is rendered it already labels the banner
    // (and the surrounding link), so the responsive images must not repeat that
    // text as their alt — otherwise the same phrase appears 3x in the DOM
    // (heading + desktop alt + mobile alt). Only an explicit `alt` overrides this.
    const imageAlt = alt ?? (title ? '' : '')

    return (
        <ContainerPrimary className={className}>
            <article>
                <Link
                    href={(href ?? '') as any}
                    className="relative inline-block h-full w-full"
                >
                    {title && <Title title={title} />}
                    <figure className="m-0">
                        <Image
                            loading="lazy"
                            alt={imageAlt}
                            src={img as string | StaticImport}
                            width={width || 1400}
                            height={height || 230}
                            sizes="(min-width: 1024px) min(1312px, 100vw), 0px"
                            className="hidden h-full w-full rounded-xl object-cover lg:block lg:rounded-2xl"
                            unoptimized={false}
                            quality={70}
                        />
                        <Image
                            loading="lazy"
                            alt={imageAlt}
                            src={(imgMobile ?? img) as string | StaticImport}
                            width={width || 1400}
                            height={height || 230}
                            sizes="(max-width: 1023px) 100vw, 0px"
                            className="block rounded-xl lg:hidden lg:rounded-2xl"
                            quality={100}
                            unoptimized={
                                typeof (imgMobile ?? img) === 'string' &&
                                ((imgMobile ?? img) as string).includes('.svg')
                            }
                        />
                    </figure>
                </Link>
            </article>
        </ContainerPrimary>
    )
}

export function ShowStaticBannerLoading() {
    return (
        <ContainerPrimary className="mx-auto max-w-[1400px]">
            <Skeleton
                className="hidden lg:block"
                style={{ width: 1400, height: 230 }}
            />
            <Skeleton
                className="block lg:hidden"
                style={{ width: '100%', height: '230px' }}
            />
        </ContainerPrimary>
    )
}
