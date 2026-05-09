'use client'
import ContainerPrimary from '@/components/containers/primary'
import { BannerData } from '@/queries/widgets/getWidgetsData'
import Image from '@/components/image'

type SlideItem = BannerData

type HeroCarouselProps = {
    slides: SlideItem[]
}

export default function HeroCarouselLoading({
    slides = [],
}: HeroCarouselProps) {
    const desktopSrc = slides?.[0]?.data?.img?.desktop?.file?.link
    const mobileSrc = slides?.[0]?.data?.img?.mobile?.file?.link

    return (
        <ContainerPrimary>
            <div className="relative aspect-[360/180] w-full overflow-hidden rounded-2xl lg:aspect-[1312/350]">
                <picture>
                    {desktopSrc && (
                        <source
                            media="(min-width: 1024px)"
                            srcSet={desktopSrc}
                        />
                    )}
                    <Image
                        src={mobileSrc || desktopSrc}
                        priority
                        loading="eager"
                        quality={70}
                        alt="banner"
                        className="absolute inset-0 h-full w-full object-cover"
                        fill
                    />
                </picture>
            </div>
        </ContainerPrimary>
    )
}
