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
                    <article
                        key={image?.id}
                        className="col-span-12 lg:col-span-6"
                    >
                        <Link
                            //@ts-ignore
                            href={image?.data?.href}
                            className="relative block overflow-hidden"
                        >
                            <figure className="m-0">
                                <Image
                                    width={1000}
                                    height={700}
                                    w_={1200}
                                    h_={900}
                                    sizes="(min-width: 1024px) min(calc(50vw - 2.5rem), 640px), 100vw"
                                    priority={index < 2}
                                    alt={`Categories Promotional Banner ${index}`}
                                    src={image?.data?.img?.desktop?.file?.link}
                                    className="rounded-2xl"
                                    unoptimized
                                />
                            </figure>
                        </Link>
                    </article>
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

            <div className={className}>
                <Swiper
                    {...swiperProps}
                    pagination={{
                        type: 'bullets',
                    }}
                    className="[&_.swiper-slide]:w-[646px] ltr:[&_.swiper-slide]:mr-[12px] rtl:[&_.swiper-slide]:ml-[12px]"
                >
                    {data?.map((s, idx) => {
                        const image = (
                            <figure className="m-0">
                                <Image
                                    loading={idx === 0 ? 'eager' : 'lazy'}
                                    className="mx-1 my-auto flex h-auto w-full rounded-2xl"
                                    src={s?.data?.img?.mobile?.file?.link}
                                    alt={`slide-${idx + 1}`}
                                    width={1200}
                                    height={900}
                                    w_={1200}
                                    h_={900}
                                    sizes="(max-width: 1023px) 90vw, 646px"
                                    priority={idx === 0}
                                />
                            </figure>
                        )

                        return (
                            <SwiperSlide
                                key={s.id ?? idx}
                                className="flex h-full w-full flex-col items-center justify-center"
                                style={{ display: 'flex' }}
                            >
                                <article className="w-full">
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
                                </article>
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
        </ContainerPrimary>
    )
}
