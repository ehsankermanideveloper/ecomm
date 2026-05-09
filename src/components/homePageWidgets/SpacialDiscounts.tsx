'use client'
import { ProductPLP } from '@/queries/productList/getProductList'
import ContainerPrimary from '../containers/primary'

import { Link } from '@/navigation'
import Image from 'next/image'
import CarouselProducts from '../carousels/products'
import { useTranslations } from 'next-intl'
import { ArrowLeft2, Like } from 'iconsax-react'
import { Button } from '../ui/button'

export type SpacialDiscountsProps = {
    className?: string
    href?: string
    data: ProductPLP[]
    title?: string
}

export default function SpacialDiscounts({
    data,
    href,
    title,
}: SpacialDiscountsProps) {
    const t = useTranslations()
    const query = href?.split('?')?.[1] ?? ''

    return (
        <ContainerPrimary className='px-0'>
            <div className="relative flex flex-col items-start rounded-2xl border border-[#FFD6C5] bg-[#FFF8F5] py-3 lg:flex-row lg:gap-6 lg:px-4 lg:py-6">
                <section className="flex w-full flex-row justify-between px-4 lg:hidden">
                    <p className="flex flex-row items-center justify-start gap-2  text-justify text-start text-sm font-bold text-grayscale-950 ">
                        <Like className="text-warning-500" />
                        {title}
                    </p>
                    {href && (
                        <Link
                            href={{
                                pathname: '/search',
                                query,
                            }}
                            className="flex items-center gap-x-1 text-nowrap border-b border-transparent text-xs font-medium lg:text-sm"
                        >
                            <Button
                            size={'sm'}
                                variant={'outline'}
                                className="border-warning-500 text-warning-500"
                            >
                                {t('view-all')}{' '}
                            </Button>
                        </Link>
                    )}
                </section>
                <div className="relative hidden w-[131px] flex-col items-center justify-center gap-3 bg-transparent py-6 ps-4 lg:flex lg:w-[260px] lg:gap-6">
                     <Image
                   loading="lazy"
                        alt="Popular Product"
                        className=""
                        width={260}
                        height={320}
                        src={'/widgets-SpacialDiscounts/2.png'}
                        unoptimized
                    />

                    {/* <DiscountCountdown
                        endDate="2025-12-31T23:59:59Z"
                        onExpire={() => console.log('expired')}
                        showDays={true}
                        persianDigits={true}
                    /> */}

                    <p className="px-4 text-justify text-start font-bold text-grayscale-950 lg:px-6 lg:text-2xl">
                        {title}
                    </p>
                    {href && (
                        <Link
                            href={{
                                pathname: '/search',
                                query,
                            }}
                            className="flex items-center gap-x-1 text-nowrap border-b border-transparent text-xs font-medium text-primary-600 duration-200 hover:border-primary-600 max-lg:border-primary-600 lg:text-sm"
                        >
                            {t('view-all')}{' '}
                            <ArrowLeft2
                                className="max-lg:hidden ltr:rotate-180"
                                size={20}
                            />
                        </Link>
                    )}
                </div>
                <CarouselProducts
                    data={data}
                    responsive={{
                        320: {
                            slidesPerView: 1.3,
                            spaceBetween: 8,
                        },
                        393: {
                            slidesPerView: 2.3,
                            spaceBetween: 8,
                        },
                        992: {
                            slidesPerView: 3.2,
                            spaceBetween: 24,
                        },
                    }}
                    className="!mt-0 !w-[calc(100%)] max-w-none lg:!w-[calc(100%-284px)]"
                    unmountClassName="[&_.swiper-slide]:w-[294.75px] ltr:[&_.swiper-slide]:mr-[24px] rtl:[&_.swiper-slide]:ml-[24px]"
                />
            </div>
        </ContainerPrimary>
    )
}
