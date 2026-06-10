import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { ProductPLP } from '@/queries/productList/getProductList'
import { Star1 } from 'iconsax-react'
import type { FC, ReactNode } from 'react'
import { ProductDirection } from './ChangeProductDirectionItem'
import { useTranslations } from 'next-intl'
import ShowCities from './ShowCities'
import { FormattedPrice } from '@/queries/types'

interface ProductDetailsCardProps {
    direction: ProductDirection
    activeStoreCount: number
    storeName: string
    title: string | ReactNode
    review: ProductPLP['review']
    cities: ProductPLP['cities']
    formattedPrice: ProductPLP['formattedPrice']
    className?: string
}

const ProductDetailsCard: FC<ProductDetailsCardProps> = ({
    direction = 'horizontal',
    formattedPrice,
    activeStoreCount,
    storeName,
    cities,
    review,
    title,
    className,
}) => {
    const t = useTranslations()
    return (
        <div
            className={cn(
                'col-span-6 flex flex-col gap-6',
                direction == 'horizontal' ? 'col-span-12' : 'col-span-6',
                className
            )}
        >
            <p className="line-clamp-2 flex min-h-16 max-w-[80%] flex-row flex-wrap text-start text-xs font-medium text-grayscale-950 lg:text-lg">
                {title}
            </p>
            <ShowCities
                activeStoreCount={activeStoreCount}
                storeName={storeName}
                cities={cities ?? []}
            />
            <div className="flex flex-row justify-between">
                <div className="flex flex-col items-end justify-center">
                    <div className="flex flex-row items-center gap-1.5 text-xs font-bold">
                        <Star1 color="#FFC700" size="1rem" />{' '}
                        <span className="text-black">{review?.avg}</span>{' '}
                        <span className="text-[#847379]">
                            ({review?.count} {t('reviews')})
                        </span>
                    </div>
                    <div className="h-6" />
                </div>
                <ShowPrice
                    price={formattedPrice as FormattedPrice}
                    className={cn(
                        'font-bold text-grayscale-700',
                        formattedPrice?.fixed?.value ? 'text-xl' : 'text-lg'
                    )}
                />
            </div>
        </div>
    )
}
export default ProductDetailsCard
