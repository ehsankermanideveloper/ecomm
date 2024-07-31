'use client'
import { cn } from '@/lib/utils'
import { useState, type FC } from 'react'
import { ProductsListProps } from '..'
import ChangeProductDirectionItem, {
    ProductDirection,
} from './ChangeProductDirectionItem'
import ProductItem from './ProductItem'
import ProductListTitle from './ProductListTitle'

export interface ProductsProps {
    items: ProductsListProps['products']
    description: string
    title: string
    className?: string
}

const Products: FC<ProductsProps> = ({
    items,
    description,
    title,
    className,
}) => {
    const [direction, setDirection] = useState<ProductDirection>('horizontal')
    return (
        <div className={cn('flex w-full flex-col gap-6', className)}>
            <div className="flex w-full flex-row items-start justify-between">
                <ProductListTitle
                    description={description}
                    title={title}
                    productCount={items.length}
                />

                <ChangeProductDirectionItem onChange={setDirection} />
            </div>

            <div className={cn('grid w-full grid-cols-12 gap-6')}>
                {items.map((item) => (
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
                ))}
            </div>
        </div>
    )
}
export default Products
