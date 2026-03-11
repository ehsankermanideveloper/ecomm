import { cn } from '@/lib/utils'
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
    return (
        <section
            className={cn(
                'product-list grid w-full grid-cols-12 gap-2 lg:gap-6'
            )}
        >
            {items.map((item) => (
                <ProductItem
                    key={item.slug}
                    className={cn(
                        direction === 'horizontal'
                            ? 'col-span-12 sm:col-span-6 lg:col-span-4'
                            : 'col-span-12 lg:col-span-6'
                    )}
                    product={item}
                    locale="en"
                    direction={direction}
                />
            ))}
        </section>
    )
}
