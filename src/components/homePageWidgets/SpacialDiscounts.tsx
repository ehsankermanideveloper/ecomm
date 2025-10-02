'use client'
import React from 'react'
import ContainerPrimary from '../containers/primary'
import ProductItem from '../productList/products/ProductItem'
import { ProductPLP } from '@/queries/productList/getProductList'
import { cn } from '@/lib/utils'
import Image from 'next/image'

export type SpacialDiscountsProps = {
    className?: string
    data: ProductPLP[]
}

export default function SpacialDiscounts({
    className,
    data,
}: SpacialDiscountsProps) {
    return (
        <ContainerPrimary className="overflow-auto no-scrollbar">
            <div
                className={cn(
                    'flex h-[25rem] w-fit flex-row justify-start gap-6 overflow-auto rounded-3xl bg-primary-200 p-5',
                    className
                )}
            >
                <div className="flex h-full w-[300px] flex-col items-center justify-center gap-10 bg-transparent">
                    <Image
                        alt="Spacial Discounts"
                        className="h-auto w-[270px]"
                        width={300}
                        height={300}
                        src={'/widgets-SpacialDiscounts/1.png'}
                    />

                    <span className="text-center text-2xl font-bold">
                        {' '}
                        Biggest Daily <br /> Discounts
                    </span>
                </div>

                {data?.map((product) => (
                    <ProductItem
                        key={product?.slug}
                        product={product}
                        className="h-full w-[210px] bg-white"
                    />
                ))}
            </div>
        </ContainerPrimary>
    )
}
