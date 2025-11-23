'use client'

import { FC, useMemo, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import Carousel from '@/components/carousels/carousel'
import { SwiperSlide } from 'swiper/react'

import { TCustomersImagesResult } from '@/queries/reviews/useCustomersImages'
import ShowAllDialog from '../productPage/components/productGallery/ShowAllDialog'

interface IProps {
    customerFiles: TCustomersImagesResult[]
}

const CustomerImagesMobile: FC<IProps> = ({ customerFiles }) => {
    const t = useTranslations()

    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)

    const imagesList = useMemo(() => {
        return customerFiles
            .map((item) => item.files.map((file) => file))
            .flat()
    }, [customerFiles])

    return (
        <section className="flex flex-col gap-4 md:hidden md:gap-6">
            <ShowAllDialog
                open={isDialogOpen}
                galleries={imagesList}
                onOpenChange={setIsDialogOpen}
            />

            <h3 className="text-base font-semibold text-grayscale-950 md:text-xl md:font-bold">
                {t('customer-images')}
            </h3>

            <Carousel
                nextID="customer-images-next"
                prevID="customer-images-prev"
                responsive={{
                    320: {
                        slidesPerView: 2.5,
                        spaceBetween: 8,
                    },
                    768: {
                        slidesPerView: 3,
                        spaceBetween: 12,
                    },
                }}
            >
                {imagesList?.map((file, idx) => (
                    <SwiperSlide key={idx}>
                        <div className="group relative flex h-[116px] w-[116px] flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#F2F2F2]">
                            <Image
                                src={file.link}
                                alt={`Thumbnail ${idx}`}
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-black/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        </div>
                    </SwiperSlide>
                ))}
            </Carousel>
        </section>
    )
}

export default CustomerImagesMobile
