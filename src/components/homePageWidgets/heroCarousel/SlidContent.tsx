import Image from 'next/image'
import { headers } from 'next/headers'

export function SlideContent({
    idx,
    mobileSrc,
    desktopSrc,
}: {
    idx: number
    mobileSrc: string
    desktopSrc: string
}) {
    const h = headers()
    const device = h.get('x-device')
    const isDesktop = device === 'desktop'

    return (
        <div className="swiper-slide-content">
            <Image
                loading={idx === 0 ? 'eager' : 'lazy'}
                className="slide-img"
                src={isDesktop ? desktopSrc : mobileSrc}
                alt={`slide-${idx + 1}`}
                fill
                sizes="(min-width: 1024px) 1312px, 100vw"
                priority={idx === 0}
            />
            <div className="overlay-gradient" />
        </div>
    )
}
