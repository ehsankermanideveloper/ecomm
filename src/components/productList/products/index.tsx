'use client'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useEffect, useState, type FC } from 'react'
import { useInView } from 'react-intersection-observer'
import { Product } from '..'
import ChangeProductDirectionItem, {
    ProductDirection,
} from './ChangeProductDirectionItem'
import ProductItem from './ProductItem'
import ProductListTitle from './ProductListTitle'
import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'

export interface ProductsProps {
    items: Response<ResultPLP>[]
    description: string
    title: string
    className?: string
    productCount: number
    fetchNextPage?: () => void
}

const Products: FC<ProductsProps> = ({
    items,
    description,
    title,
    className,
    productCount,
    fetchNextPage,
}) => {
    const [direction, setDirection] = useState<ProductDirection>('horizontal')
    const { ref, inView } = useInView()

    useEffect(() => {
        if (inView) {
            fetchNextPage()
        }
    }, [fetchNextPage, inView])

    return (
        <div className={cn('flex w-full flex-col gap-6', className)}>
            <div className="flex w-full flex-row items-start justify-between">
                <ProductListTitle
                    description={description}
                    title={title}
                    productCount={productCount}
                />

                <ChangeProductDirectionItem onChange={setDirection} />
            </div>

            <div className={cn('grid w-full grid-cols-12 gap-6')}>
                {items?.map((page) =>
                    page?.result?.products?.map((item) => (
                        <ProductItem
                            key={item.slug}
                            className={cn(
                                direction == 'horizontal'
                                    ? 'col-span-6 lg:col-span-4'
                                    : 'col-span-12 lg:col-span-6'
                            )}
                            product={item}
                            locale="en"
                            direction={direction}
                        />
                    ))
                )}
            </div>
            <Button variant="ghost" ref={ref} onClick={fetchNextPage}>
                load More...
            </Button>
        </div>
    )
}
export default Products
