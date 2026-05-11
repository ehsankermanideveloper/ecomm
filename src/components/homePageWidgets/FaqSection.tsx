'use client'
import ContainerPrimary from '@/components/containers/primary'
import useResponsive from '@/lib/useResponsive'
import { Link } from '@/navigation'
import { BannerData } from '@/queries/widgets/getWidgetsData'
import Image from '@/components/image'
import {
    A11y,
    Autoplay,
    EffectFade,
    Keyboard,
    Pagination,
} from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

type SlideItem = BannerData

type FaqSectionProps = {
    slides: SlideItem[]
    autoplay?: boolean | { delay: number; pauseOnMouseEnter?: boolean }
    loop?: boolean
    effect?: 'slide' | 'fade'
    showNav?: boolean
    className?: string
    breakpoints?: Record<number, { slidesPerView: number }>
}

export default function FaqSection({
    slides = [],
    autoplay = false,
    loop = false,
    effect = 'slide',

    className = '',
}: FaqSectionProps) {
    const { isDesktop } = useResponsive()
    const mobileBreakPoints = {
        320: { slidesPerView: 1.5, spaceBetween: 20 },
        420: { slidesPerView: 2, spaceBetween: 20 },
        500: { slidesPerView: 2.5, spaceBetween: 20 },
        768: { slidesPerView: 4, spaceBetween: 20 },
        1024: { slidesPerView: 5, spaceBetween: 20 },
    }
    const desktopBreakPoints = {
        1024: { slidesPerView: 5, spaceBetween: 20 },
    }

    const swiperProps = {
        modules: [Pagination, Autoplay, Keyboard, A11y, EffectFade],
        loop,
        speed: 700,
        effect,
        keyboard: { enabled: true },
        a11y: { enabled: true },
        autoplay: autoplay
            ? {
                  delay: 5000,
                  pauseOnMouseEnter: true,
                  ...(typeof autoplay === 'object' ? autoplay : {}),
              }
            : false,
        breakpoints: !isDesktop ? mobileBreakPoints : desktopBreakPoints,
    }

    return (
        <ContainerPrimary>
            <div className={` ${className}`}>
                <Swiper
                    {...swiperProps}
                    // pagination={{
                    //     type: 'progressbar',
                    // }}
                    className="[&_.swiper-slide]:w-[246.4px] ltr:[&_.swiper-slide]:mr-5 rtl:[&_.swiper-slide]:ml-5"
                >
                    {slides.map((s, idx) => {
                        const [pathname, query] = (s?.data?.href ?? '').split(
                            '?'
                        )
                        const image = (
                            <Image
                                loading={idx === 0 ? 'eager' : 'lazy'}
                                className="w-full rounded-xl"
                                src={s.data?.img?.desktop?.file?.link}
                                alt={`slide-${idx + 1}`}
                                width={200}
                                height={100}
                                w_={400}
                                h_={200}
                                sizes="(min-width: 1024px) 246px, 42vw"
                                priority={idx === 0}
                            />
                        )

                        return (
                            <SwiperSlide key={s.id ?? idx} className=" ">
                                {s?.data?.href ? (
                                    <Link
                                        className="w-full"
                                        href={{
                                            // @ts-expect-error
                                            pathname: '/' + pathname,
                                            query,
                                        }}
                                        aria-label={`Slide ${idx + 1}`}
                                    >
                                        {image}
                                    </Link>
                                ) : (
                                    image
                                )}
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
        </ContainerPrimary>
    )
}
