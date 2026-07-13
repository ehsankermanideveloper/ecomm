'use client'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import Title from '@/components/homePageWidgets/Title'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { WidgetsDataType } from '@/queries/widgets/getWidgetsData'
import { SwiperSlide } from 'swiper/react'
import Card from './card'
import { useTranslations } from 'next-intl'
import { ProductPLP } from '@/queries/productList/getProductList'
import { ElementType } from 'react'

export default function CarouselCategories({
    data,
    className,
    title,
    query,
    TagTitle,
    TagTitleCart,
}: {
    data: WidgetsDataType['productCategoryWidget']
    className?: string
    title?: string
    query?: string
    TagTitle?: ElementType
    TagTitleCart?: ElementType
}) {
    const t = useTranslations()
    if (data?.data?.length === 0) return null

    return (
        <ContainerPrimary className={cn('relative', className)}>
            {title && <Title title={title} as={TagTitle} />}
            <Carousel
                nextID={'category-widget-next'}
                prevID={'category-widget-prev'}
                responsive={{
                    320: {
                        slidesPerView: 3.5,
                        spaceBetween: 20,
                    },
                    760: {
                        slidesPerView: 5.5,
                        spaceBetween: 20,
                    },
                    1024: {
                        slidesPerView: 7.5,
                        spaceBetween: 20,
                    },
                }}
                unmountClassName="[&_.swiper-slide]:w-[83.7px] md:[&_.swiper-slide]:w-[157.6px] ltr:[&_.swiper-slide]:mr-5 rtl:[&_.swiper-slide]:ml-5"
            >
                {data?.data?.map((category: ProductPLP) => {
                    const slug = category?.slug
                    const image =
                        category?.image?.link ??
                        '/defaultImages/No_image_available.svg'
                    const title = category?.name

                    return (
                        <SwiperSlide key={slug} className="relative">
                            {category?.maxDiscount?.precent && (
                                <div className="absolute left-1/2 top-0 z-10 flex h-[27px] min-w-[79px] -translate-x-1/2 items-center justify-center text-nowrap rounded-lg bg-error-600 px-2 text-xs text-white">
                                    {t('max-discount', {
                                        discount:
                                            category?.maxDiscount?.precent,
                                    })}
                                </div>
                            )}
                            {slug && (
                                <article>
                                    <Link
                                        href={{
                                            pathname: `/search/[slug]`,
                                            params: { slug },
                                            query,
                                        }}
                                        className="flex flex-col items-center gap-4"
                                    >
                                        <Card
                                            {...{ image, title }}
                                            TagTitle={TagTitleCart}
                                        />
                                    </Link>
                                </article>
                            )}
                        </SwiperSlide>
                    )
                })}
            </Carousel>
        </ContainerPrimary>
    )
}
