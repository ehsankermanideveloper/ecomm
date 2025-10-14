'use client'
import ContainerPrimary from '@/components/containers/primary'
import { Link } from '@/navigation'
import { BannerData } from '@/queries/widgets/getWidgetsData'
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
    breakpoints,
}: FaqSectionProps) {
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
        breakpoints: breakpoints || {
            0: { slidesPerView: 2 },
            500: { slidesPerView: 2.5 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
        },
    }

    console.log({ slides })

    // const urls = [
    //     {
    //         link: 'faq?id=how-can-i-place-an-order',
    //         text: 'چطور سفارش ثبت کنم',
    //     },
    //     {
    //         link: 'landing/seller',
    //         text: 'چطور دکان را فعال کنم',
    //     },
    //     {
    //         link: 'faq?id=how-much-is-the-shipping-cost',
    //         text: 'ایا ارسال رایگان است',
    //     },
    //     {
    //         link: 'faq?id=how-can-i-track-my-order-shipment',
    //         text: 'پیگیری سفارش',
    //     },
    //     {
    //         link: 'faq?id=how-can-i-contact-customer-support',
    //         text: 'چطور با پشتیبانی تماس بگیرم',
    //     },
    // ]

    return (
        <ContainerPrimary>
            <div
                className={`hero-carousel ${className}`}
                style={{ height: '100px' }}
            >
                <Swiper
                    {...swiperProps}
                    pagination={{
                        type: 'progressbar',
                    }}
                >
                    {slides.map((s, idx) => {
                        const [pathname, query] = (s?.data?.href ?? '').split(
                            '?'
                        )
                        const image = (
                            <img
                                className="mx-auto my-auto flex h-full rounded-2xl"
                                src={s.data?.img?.desktop?.file?.link}
                                alt={`slide-${idx + 1}`}
                                loading="lazy"
                                width={200}
                                height={100}
                            />
                        )

                        return (
                            <SwiperSlide
                                key={s.id ?? idx}
                                className="flex h-full w-full flex-col items-center justify-center"
                                style={{ display: 'flex' }}
                            >
                                {s?.data?.href ? (
                                    <Link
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
