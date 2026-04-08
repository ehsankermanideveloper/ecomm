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
import { Box, I24Support, TruckFast } from 'iconsax-react'
import { Children } from '@/_types'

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

const Icons = ({
    index,
    color = '#3C44FF',
}: {
    index: number
    color?: string
}) => {
    switch (index) {
        case 0:
            return <Box size={32} variant="Outline" color={color} />
        case 1:
            return <I24Support size={32} variant="Outline" color={color} />
        case 2:
            return (
                <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M30.1349 22.1297L26.6682 16.3964C26.1349 15.5964 25.4682 14.9297 24.6682 14.5297L24.0016 14.1297C23.3349 13.7297 22.5349 13.5964 21.7349 13.5964H18.4016V6.39635C18.4016 4.52969 16.8016 2.92969 14.9349 2.92969H5.06823C3.20156 2.92969 1.60156 4.52969 1.60156 6.39635V22.663C1.60156 24.5297 3.20156 26.1297 5.06823 26.1297H15.4682L15.6016 26.263C16.2682 27.463 17.4682 28.3964 18.6682 28.7964L22.4016 30.263C22.5349 30.263 22.6682 30.263 22.8016 30.263C23.2016 30.263 23.6016 29.9964 23.7349 29.5964C23.8682 29.063 23.7349 28.5297 23.2016 28.263L19.4682 26.7964C18.5349 26.3964 17.8682 25.863 17.3349 25.063L13.3349 18.5297C13.0682 18.1297 13.0682 17.463 13.4682 17.1964C13.7349 16.9297 14.0016 16.9297 14.2682 16.9297C14.5349 16.9297 14.9349 17.063 15.0682 17.3297L18.0016 20.663C18.1349 20.9297 18.4016 20.9297 18.8016 20.9297H21.4682C22.0016 20.9297 22.5349 20.5297 22.5349 19.863C22.5349 19.1964 22.1349 18.7964 21.4682 18.7964H19.2016L18.4016 17.863V15.463H21.7349C22.1349 15.463 22.6682 15.5964 23.0682 15.7297L23.8682 16.1297C24.4016 16.3964 24.8016 16.7964 25.0682 17.3297L28.5349 23.063C28.6682 23.3297 29.0682 23.5964 29.3349 23.5964C29.4682 23.5964 29.7349 23.5964 29.8682 23.463C30.2682 23.1964 30.5349 22.663 30.1349 22.1297ZM14.2682 15.063C13.4682 15.063 12.5349 15.3297 12.0016 15.9964C10.9349 17.063 10.8016 18.663 11.6016 19.863L14.4016 24.263H5.06823C4.26823 24.263 3.60156 23.5964 3.60156 22.7964V6.39635C3.60156 5.59635 4.26823 4.92969 5.06823 4.92969H14.8016C15.6016 4.92969 16.2682 5.59635 16.2682 6.39635V15.863C15.7349 15.3297 15.0682 15.063 14.2682 15.063Z"
                        fill={color}
                    />
                    <path
                        d="M7.46719 12.0001C6.00052 13.4667 6.00052 15.7334 7.46719 17.2001C7.60052 17.3334 7.86719 17.4667 8.13385 17.4667C8.40052 17.4667 8.66719 17.3334 8.80052 17.2001C9.20052 16.8001 9.20052 16.1334 8.80052 15.7334C8.13385 15.0667 8.13385 14.0001 8.80052 13.3334C9.46719 12.6667 10.5339 12.6667 11.2005 13.3334C11.6005 13.7334 12.2672 13.7334 12.6672 13.3334C13.0672 12.9334 13.0672 12.2667 12.6672 11.8667C11.2005 10.5334 8.80052 10.5334 7.46719 12.0001Z"
                        fill={color}
                    />
                </svg>
            )
        case 3:
            return <TruckFast size={32} variant="Outline" color={color} />
        default:
            break
    }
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
        320: { slidesPerView: 4, spaceBetween: 32 },
        420: { slidesPerView: 4, spaceBetween: 32 },
        500: { slidesPerView: 4, spaceBetween: 32 },
        768: { slidesPerView: 4, spaceBetween: 24 },
        1024: { slidesPerView: 4, spaceBetween: 24 },
    }
    const desktopBreakPoints = {
        1024: { slidesPerView: 4, spaceBetween: 24 },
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

    const text = [
        { title: 'تنوع بالای اجناس', href: '' },
        { title: 'پشتیبانی سریع و آسان', href: '' },
        { title: 'پرداخت درب منزل', href: '' },
        { title: 'ارسال رایگان در هرات', href: '' },
    ]

    const Component = ({ index, title }: { index: number; title: string }) => (
        <div className="flex flex-col items-center gap-2 rounded-xl lg:h-20 lg:flex-row lg:bg-[linear-gradient(90deg,#EEF4FF_0%,#FFFFFF_100%)] lg:p-3">
            <div className="flex size-14 items-center justify-center rounded-full border-[3px] border-primary-50 bg-primary-100">
                <Icons index={index} />
            </div>
            <p className="line-clamp-2 text-xs font-semibold text-grayscale-900 max-lg:text-center lg:line-clamp-1 lg:text-xl lg:text-grayscale-950">
                {title}
            </p>
        </div>
    )
    return (
        <ContainerPrimary>
            <div className={className}>
                <Swiper
                    {...swiperProps}
                    className="[&_.swiper-slide]:w-[310px] ltr:[&_.swiper-slide]:mr-6 rtl:[&_.swiper-slide]:ml-6"
                >
                    {slides?.map((s, idx) => {
                        const [pathname, query] = (s?.data?.href ?? '').split(
                            '?'
                        )

                        return (
                            <SwiperSlide key={s.id ?? idx} className="!h-auto">
                                {s?.data?.href ? (
                                    <Link
                                        className="w-full"
                                        href={{
                                            // @ts-expect-error
                                            pathname: '/' + pathname,
                                            query,
                                        }}
                                    >
                                        <Component
                                            index={idx}
                                            title={text[idx]?.title}
                                        />
                                    </Link>
                                ) : (
                                    <Component
                                        index={idx}
                                        title={text[idx]?.title}
                                    />
                                )}
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
        </ContainerPrimary>
    )
}
