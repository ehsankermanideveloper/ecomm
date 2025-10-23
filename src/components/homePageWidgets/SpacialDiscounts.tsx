'use client'
import React from 'react'
import ContainerPrimary from '../containers/primary'
import ProductItem from '../productList/products/ProductItem'
import { ProductPLP } from '@/queries/productList/getProductList'
import { cn } from '@/lib/utils'

import { Button } from '../ui/button'
import HorizontalScroll from '../horizontalScroll/HorizontalScroll'
import useResponsive from '@/lib/useResponsive'
import Title from './Title'

import Link from 'next/link'

export type SpacialDiscountsProps = {
    className?: string
    href?: string
    data: ProductPLP[]
    title?: string
}

export default function SpacialDiscounts({
    className,
    data,
    href,
    title,
}: SpacialDiscountsProps) {
    const { isDesktop } = useResponsive()

    if (isDesktop)
        return (
            <ContainerPrimary>
                <div className="relative flex flex-row rounded-2xl bg-primary-200 p-5 ps-[230px]">
                    <div className="absolute start-5 flex h-full w-[200px] flex-col items-start justify-center gap-10 bg-transparent">
                        {/* <Image
                            alt="Spacial Discounts"
                            className="h-auto w-[270px]"
                            width={300}
                            height={300}
                            src={'/widgets-SpacialDiscounts/1.png'}
                        /> */}

                        <span className="text-start text-3xl font-bold leading-10 text-grayscale-950">
                            {title}
                        </span>
                        <Link href={href ?? '#'}>
                            <Button variant={'default'} className="">
                                مشاهده همه
                            </Button>
                        </Link>
                    </div>
                    <HorizontalScroll className="">
                        <div
                            className={cn(
                                'no-scroll p-s-[200px relative flex h-[25rem] w-fit flex-row justify-start gap-6 rounded-3xl',
                                className
                            )}
                        >
                            {data?.map((product) => (
                                <ProductItem
                                    key={product?.slug}
                                    product={product}
                                    className="h-full w-[210px] bg-white"
                                />
                            ))}
                        </div>
                    </HorizontalScroll>
                </div>
            </ContainerPrimary>
        )
    return (
        <ContainerPrimary>
            <Title
                title={
                    <div className="flex w-full flex-row items-center justify-between gap-2">
                        <span className="">{title}</span>
                        <Link
                            href={href ?? '#'}
                            className="text-sm text-primary-600 underline"
                        >
                            مشاهده همه
                        </Link>
                    </div>
                }
            />
            <div className="flex flex-row rounded-2xl bg-primary-200 p-5">
                <HorizontalScroll className="">
                    <div
                        className={cn(
                            'no-scroll p-s-[200px relative flex h-[25rem] w-fit flex-row justify-start gap-6 rounded-3xl',
                            className
                        )}
                    >
                        {data?.map((product) => (
                            <ProductItem
                                key={product?.slug}
                                product={product}
                                className="h-full w-[210px] bg-white"
                            />
                        ))}
                    </div>
                </HorizontalScroll>
            </div>
        </ContainerPrimary>
    )
}
