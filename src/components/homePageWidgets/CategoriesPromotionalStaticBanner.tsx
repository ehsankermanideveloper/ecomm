'use client'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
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
import ContainerPrimary from '../containers/primary'
import Title from './Title'

type SlideItem = BannerData

type CategoriesPromotionalStaticBannerProps = {
    data: SlideItem[]
    className?: string
    title?: string
}

export default function CategoriesPromotionalStaticBanner({
    data,

    title,
    className,
}: CategoriesPromotionalStaticBannerProps) {
    const { isDesktop } = useResponsive()

    if (isDesktop)
        return (
            <ContainerPrimary
                className={cn('grid grid-cols-12 gap-5', className)}
            >
                {title && <Title title={title} />}
                {data?.map((image, index) => (
                    <Link
                        key={image?.id}
                        //@ts-ignore
                        href={image?.data?.href}
                        className="col-span-12 overflow-hidden rounded-2xl lg:col-span-6"
                    >
                        <Image
                            className=""
                            width={1000}
                            height={500}
                            alt={`Categories Promotional Banner ${index}`}
                            src={image?.data?.img?.desktop?.file?.link+'&x-oss-process=image%2Fresize&h_=250&w_=250'}
                            unoptimized
                        />
                    </Link>
                ))}
            </ContainerPrimary>
        )
    const swiperProps = {
        modules: [Pagination, Autoplay, Keyboard, A11y, EffectFade],
        loop: false,
        speed: 700,
        effect: 'slide',
        keyboard: { enabled: true },
        a11y: { enabled: true },
        autoplay: false,
        breakpoints: {
            0: { slidesPerView: 1 },
            500: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 3 },
        },
    }

    return (
        <ContainerPrimary className="">
            {title && <Title title={title} className="-mb-6 mt-8" />}
            <div
                className={`hero-carousel ${className}`}
                style={{
                    aspectRatio: isDesktop ? '24/5' : '12/8',
                }}
            >
                <Swiper
                    {...swiperProps}
                    pagination={{
                        type: 'bullets',
                    }}
                >
                    {data?.map((s, idx) => {
                        const image = (
                            <Image
                                className="mx-1 my-auto flex h-auto w-full rounded-2xl"
                                src={s?.data?.img?.desktop?.file?.link}
                                alt={`slide-${idx + 1}`}
                                loading="lazy"
                                width={1200}
                                height={900}
                                unoptimized
                            />
                        )

                        return (
                            <SwiperSlide
                                key={s.id ?? idx}
                                className="flex h-full w-full flex-col items-center justify-center"
                                style={{ display: 'flex' }}
                            >
                                {s?.data?.img?.desktop?.file?.link ? (
                                    <Link
                                        className="mx-1"
                                        // @ts-ignore
                                        href={s?.data?.href}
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
