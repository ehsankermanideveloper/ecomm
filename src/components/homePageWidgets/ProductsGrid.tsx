'use client'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { ProductPLP } from '@/queries/productList/getProductList'
import { WidgetsType } from '@/queries/widgets/getWidgetsData'
import { HuobiToken } from 'iconsax-react'
import Image from '@/components/image'
import { FC, useId } from 'react'
import { SwiperSlide } from 'swiper/react'
import CarouselProducts from '../carousels/products'
import ContainerPrimary from '../containers/primary'
import { useTranslations } from 'next-intl'

interface IProductGridProps extends WidgetsType<ProductPLP> {
    className?: string
    subTitle?: string
}

export const ProductGrid: FC<IProductGridProps> = (props) => {
    const id = useId().replaceAll(':', '')
    const t = useTranslations()
    const { isDesktop } = useResponsive()

    // Convert: 3 products per slide
    const data = props?.data?.reduce<ProductPLP[][]>((acc, _, i, arr) => {
        if (i % 3 === 0) acc.push(arr.slice(i, i + 3))
        return acc
    }, [])

    const responsive = {
        320: {
            slidesPerView: 1.5,
            spaceBetween: 12,
        },
        768: {
            slidesPerView: 2.5,
            spaceBetween: 12,
        },
        1024: {
            slidesPerView: 4,
            spaceBetween: 12,
        },
    }

    return (
        <ContainerPrimary className={cn('max-lg:!px-0', props?.className)}>
            <CarouselProducts
                title={props?.title}
                subTitle={props?.subTitle ?? props?.description}
                icon={
                    <HuobiToken
                        size={isDesktop ? 30 : 20}
                        className="text-error-500"
                    />
                }
                viewAll={{
                    url: props?.viewAll?.url!,
                    exist: true,
                }}
                responsive={responsive}
                className="lg:!px-0"
                unmountClassName="[&_.swiper-slide]:w-[319px] ltr:[&_.swiper-slide]:mr-[12px] rtl:[&_.swiper-slide]:ml-[12px]"
            >
                {data?.map((products, index) => (
                    <SwiperSlide key={'products-' + id + index}>
                        {products?.map((product, i) => {
                            const productLabel = `${product?.productName} ${t('code')}  ${product?.productCode}`

                            return (
                                <article
                                    key={'product-' + id + i}
                                    className="mb-3"
                                >
                                    <Link
                                        href={{
                                            pathname: '/product/[slug]',
                                            params: { slug: product?.slug },
                                        }}
                                        className={cn(
                                            'relative flex items-center rounded-lg bg-[#F7F7F7] px-2.5 py-3'
                                        )}
                                    >
                                        <figure className="m-0 flex items-start gap-3 lg:items-center lg:gap-4">
                                            <Image
                                                loading="lazy"
                                                src={
                                                    (product?.gallery?.[0]
                                                        ?.url as string) +
                                                    '&x-oss-process=image%2Fresize&h_=250&w_=250'
                                                }
                                                className="inline-block h-[72px] w-[72px] rounded-xl"
                                                width={72}
                                                height={72}
                                                h_={72}
                                                w_={72}
                                                sizes="72px"
                                                alt={product?.productName ?? ''}
                                                unoptimized
                                            />
                                            <figcaption className="line-clamp-2 block text-sm text-grayscale-950">
                                                {productLabel}
                                            </figcaption>
                                        </figure>
                                    </Link>
                                </article>
                            )
                        })}
                    </SwiperSlide>
                ))}
            </CarouselProducts>
        </ContainerPrimary>
    )
}
