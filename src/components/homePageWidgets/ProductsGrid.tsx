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

interface IProductGridProps extends WidgetsType<ProductPLP> {
    className?: string
    subTitle?: string
}

export const ProductGrid: FC<IProductGridProps> = (props) => {
    const id = useId()
    const { isDesktop } = useResponsive()

    // Convert: 3 products per slide
    const data = props?.data?.reduce<ProductPLP[][]>((acc, _, i, arr) => {
        if (i % 3 === 0) acc.push(arr.slice(i, i + 3))
        return acc
    }, [])

    const responsive = {
        320: {
            slidesPerView: 1.2,
            spaceBetween: 24,
        },
        768: {
            slidesPerView: 2.8,
            spaceBetween: 30,
        },
        1024: {
            slidesPerView: 4,
            spaceBetween: 48,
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
                unmountClassName="[&_.swiper-slide]:w-[292px] ltr:[&_.swiper-slide]:mr-[48px] rtl:[&_.swiper-slide]:ml-[48px]"
            >
                {data?.map((products, index) => (
                    <SwiperSlide key={'products-' + id + index}>
                        {products?.map((product, i) => (
                            <Link
                                href={{
                                    pathname: '/product/[slug]',
                                    params: { slug: product?.slug },
                                }}
                                key={'product-' + id + i}
                                className={cn(
                                    'relative mb-2 block h-[78px] before:absolute before:bottom-0 before:left-0 before:h-px before:w-[calc(100%-88px)] lg:mb-4 lg:h-[88px]',
                                    i === 2
                                        ? 'before:bg-transparent'
                                        : 'before:bg-grayscale-100'
                                )}
                            >
                                <div className="flex items-start gap-3 lg:items-center lg:gap-4">
                                    <Image
                                        src={
                                            (product?.gallery?.[0]?.url as string)+'&x-oss-process=image%2Fresize&h_=250&w_=250'
                                        }
                                        className="inline-block h-[72px] w-[72px] rounded-xl"
                                        width={72}
                                        height={72}
                                        h_={72}
                                        w_={72}
                                        alt=""
                                    />
                                    <h3 className="line-clamp-1 block text-nowrap text-sm text-grayscale-950">
                                        {product?.productName}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </SwiperSlide>
                ))}
            </CarouselProducts>
        </ContainerPrimary>
    )
}
