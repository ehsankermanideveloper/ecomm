'use client'
import React from 'react'
import ContainerPrimary from '../containers/primary'
import ProductItem from '../productList/products/ProductItem'
import { ProductPLP } from '@/queries/productList/getProductList'
import { cn } from '@/lib/utils'

export type SpacialDiscountsProps = {
    className?: string
    data: ProductPLP[]
}

export default function SpacialDiscounts({
    className,
    data,
}: SpacialDiscountsProps) {
    return (
        <ContainerPrimary
            className={cn(
                'flex h-[25rem] w-full flex-row justify-start gap-4 overflow-auto rounded-3xl bg-red-300 p-5',
                className
            )}
        >
            <div className="h-full bg-transparent">test sa da sd a sd a sd a sghhgjhgjhgjhgjhgjhgjhgjh</div>

            {data?.map((product) => (
                <ProductItem product={product} className="h-full  bg-white" />
            ))}
        </ContainerPrimary>
    )
}
