'use client'
import useResponsive from '@/lib/useResponsive'
import { BannerData, WidgetsType } from '@/queries/widgets/getWidgetsData'
import Image from '@/components/image'
import { SwiperSlide } from 'swiper/react'
import Carousel from '../carousels/carousel'
import ContainerPrimary from '../containers/primary'

interface ISupportSection extends WidgetsType<BannerData> {
    variant?: '3columns'
}

export default function SupportSection({
    variant = '3columns',
    data,
}: ISupportSection) {
    const { isDesktop } = useResponsive()

    if (variant === '3columns')
        return (
            <ContainerPrimary>
                <Carousel
                    nextID="next-support-columns-3"
                    prevID="prev-support-columns-3"
                    responsive={{
                        320: {
                            spaceBetween: 16,
                            slidesPerView: 3,
                        },
                        1024: {
                            spaceBetween: 16,
                            slidesPerView: 3,
                        },
                    }}
                >
                    {data?.map(({ data }, index) => {
                        const caption = isDesktop
                            ? data?.img?.desktop?.caption
                            : data?.img?.mobile?.caption

                        return (
                            <SwiperSlide
                                key={'3columns-support' + index}
                                tag="figure"
                                className="line-clamp-1 !flex !h-auto items-center justify-center gap-2 rounded-lg bg-grayscale-50 p-3 text-xl font-semibold text-grayscale-950 max-lg:flex-col max-lg:text-center max-lg:text-xs"
                            >
                                <div>
                                    <Image
                                        loading="lazy"
                                        unoptimized
                                        src={
                                            isDesktop
                                                ? data?.img?.desktop?.file?.link
                                                : data?.img?.mobile?.file?.link
                                        }
                                        alt={caption ?? ''}
                                        width={32}
                                        height={32}
                                        w_={64}
                                        h_={64}
                                        sizes="32px"
                                    />
                                </div>
                                <figcaption className="line-clamp-1">
                                    {caption}
                                </figcaption>
                            </SwiperSlide>
                        )
                    })}
                </Carousel>
            </ContainerPrimary>
        )

    return null
}
