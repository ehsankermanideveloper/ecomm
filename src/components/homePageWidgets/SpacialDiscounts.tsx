'use client'
import React from 'react'
import ContainerPrimary from '../containers/primary'
import ProductItem from '../productList/products/ProductItem'
import { ProductPLP } from '@/queries/productList/getProductList'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import HorizontalScroll from '../horizontalScroll/HorizontalScroll'
import { Button } from '../ui/button'

export type SpacialDiscountsProps = {
    className?: string
    data: ProductPLP[]
}

export default function SpacialDiscounts({
    className,
    data,
}: SpacialDiscountsProps) {
    return (
        <ContainerPrimary className="">
            <HorizontalScroll>
                <div
                    className={cn(
                        'flex h-[25rem] w-fit flex-row justify-start gap-6 rounded-3xl bg-primary-900 p-5',
                        className
                    )}
                >
                    <div className="flex h-full w-[200px] flex-col items-start justify-center gap-10 bg-transparent">
                        {/* <Image
                            alt="Spacial Discounts"
                            className="h-auto w-[270px]"
                            width={300}
                            height={300}
                            src={'/widgets-SpacialDiscounts/1.png'}
                        /> */}

                        <span className="text-start text-3xl leading-10 font-bold text-white">
                            پرفروش ترین ها
                             در چهارسوق
                        </span>
                        <Button variant={'outline'} className='bg-transparent text-white'  >
                            مشاهده همه
                        </Button>
                    </div>

                    {data?.map((product) => (
                        <ProductItem
                            key={product?.slug}
                            product={product}
                            className="h-full w-[210px] bg-white"
                        />
                    ))}
                </div>
            </HorizontalScroll>
        </ContainerPrimary>
    )
}
