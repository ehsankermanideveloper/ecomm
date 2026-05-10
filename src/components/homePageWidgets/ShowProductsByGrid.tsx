'use client'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { ProductPLP } from '@/queries/productList/getProductList'
import { WidgetsType } from '@/queries/widgets/getWidgetsData'
import Image from '@/components/image'
import { GiSmallFire } from 'react-icons/gi'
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
import Divider from '../divider'

type ShowProductsByGridProps = WidgetsType<ProductPLP> & {
    className?: string
    subTitle?: string
}

export default function ShowProductsByGrid({
    className,
    data,
    subTitle,
    title,
    typeName,
    viewAll,
}: ShowProductsByGridProps) {
    const { isDesktop, isTablet } = useResponsive()
    if (isDesktop)
        return (
            <ContainerPrimary className={cn(className)}>
                <div
                    className={cn(
                        'flex w-full flex-col p-4 gap-4 rounded-2xl border border-grayscale-300'
                    )}
                >
                    <Title
                        className="w-full justify-start"
                        title={title ?? ''}
                        icon={<GiSmallFire className="mb-4 text-red-600" />}
                    />
                    <div className="flex flex-row justify-between gap-4 ">
                        <section className="grid grid-cols-12 gap-4 w-full">
                            {data
                                ?.slice(0, 6)
                                ?.map((product, index) => (
                                    <ProductCard
                                        className={cn('col-span-6')}
                                        index={index + 1}
                                        product={product}
                                        key={product?.slug}
                                    />
                                ))}
                        </section>
                        
                        <div  className='bg-grayscale-100 min-h-[80%]  w-[4px] ' >
                            
                            </div>
                        <section className="grid grid-cols-12 gap-4 w-full">
                            {data
                                ?.slice(6, 12)
                                ?.map((product, index) => (
                                    <ProductCard
                                        className={cn('col-span-6')}
                                        index={index + 7}
                                        product={product}
                                        key={product?.slug}
                                    />
                                ))}
                        </section>
                    </div>
                </div>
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
            600: { slidesPerView: 1.5 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 5 },
        },
    }

    function changeArray<T>(arr: T[], size: number): T[][] {
        const result: T[][] = []
        for (let i = 0; i < arr.length; i += size) {
            result.push(arr.slice(i, i + size))
        }
        return result
    }

    const slides = data && data?.length > 3 ? changeArray(data, 3) : []

    return (
        <ContainerPrimary className='my-0'>
            <Title
                title={title ?? ''}
                icon={<GiSmallFire className=" text-red-600" />}
            />

            <div
                className={`hero-carousel ${className}`}
                
            >
                <Swiper
                    {...swiperProps}
                    pagination={{
                        type: 'custom',
                    }}
                    className="gap-2"
                >
                    {slides.map((s, idx) => {
                        return (
                            <SwiperSlide
                                key={s?.[0]?.slug ?? idx}
                                className="mx-1 flex h-full w-full flex-col items-center justify-start"
                                style={{ display: 'flex' }}
                            >
                                {s.map((product, index) => (
                                    <ProductCard
                                        className="my-1 w-full"
                                        index={idx * 3 + index + 1}
                                        product={product}
                                        key={product?.slug}
                                    />
                                ))}
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
        </ContainerPrimary>
    )
}

const ProductCard = ({
    index,
    product,
    className,
}: {
    product: ProductPLP
    index: number
    className?: string
}) => {
    const { isDesktop } = useResponsive()
    return (
        <Link
            className={cn(
                'flex flex-row items-center justify-start gap-3 pt-4',
                isDesktop && [1, 2, 7, 8].includes(index)
                    ? 'border-none'
                    : isDesktop
                      ? 'border-t border-t-grayscale-300'
                      : 'rounded-lg border border-grayscale-300',
                className
            )}
            //@ts-ignore
            href={`/product/${product?.slug}`}
        >
            <Image
                className="h-[80px] w-[80px] object-cover"
                width={80}
                height={80}
                w_={160}
                h_={160}
                sizes="80px"
                alt={product?.title ?? ''}
                src={(product?.gallery?.[0]?.url as string) || ''}
                priority={
                    isDesktop ? [1, 2, 7, 8].includes(index) : index <= 3
                }
            />
            <span className="text-3xl font-bold text-primary-400">{index}</span>
            <h3 className="text-base">{product?.title}</h3>
        </Link>
    )
}
