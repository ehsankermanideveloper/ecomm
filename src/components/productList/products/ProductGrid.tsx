'use client'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import ProductItem from './ProductItem'
import { ProductPLP } from '@/queries/productList/getProductList'

interface ProductGridProps {
    items: ProductPLP[]
    direction?: 'horizontal' | 'vertical'
}

export default function ProductGrid({
    items,
    direction = 'horizontal',
}: ProductGridProps) {
    const t = useTranslations()
    return (
        <section
            className={cn(
                'product-list grid w-full grid-cols-12 gap-2 lg:gap-6'
            )}
            role="list"
            aria-label={t('products')}
        >
            {items.map((item) => (
                <ProductItem
                    key={item.productId}
                    role="listitem"
                    className={cn(
                        direction === 'horizontal'
                            ? 'col-span-12 sm:col-span-6 lg:col-span-4'
                            : 'col-span-12 lg:col-span-6'
                    )}
                    product={item}
                    direction={direction}
                />
            ))}
        </section>
    )
}
