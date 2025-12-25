'use client'
import ContainerPrimary from '@/components/containers/primary'
import useResponsive from '@/lib/useResponsive'
import { BannerData } from '@/queries/widgets/getWidgetsData'
import Image from 'next/image'

type SlideItem = BannerData

type HeroCarouselProps = {
    slides: SlideItem[]
}

export default function HeroCarouselLoading({
    slides = [],
}: HeroCarouselProps) {
    const { isDesktop } = useResponsive()

    const desktopSrc = slides?.[0]?.data?.img?.desktop?.file?.link
    const mobileSrc = slides?.[0]?.data?.img?.mobile?.file?.link

    return (
        <ContainerPrimary className="">
            <Image
                className="slide-img rounded-2xl"
                src={isDesktop ? mobileSrc : desktopSrc}
                alt={`slide`}
                width={!isDesktop ? 1400 : 200}
                height={!isDesktop ? 300 : 100}

                // reserve correct responsive behavior
                // sizes="(min-width: 1024px) 1312px, 100vw"
                // reduce “first slide” late paint
            />
            <div className="overlay-gradient" />
        </ContainerPrimary>
    )
}
