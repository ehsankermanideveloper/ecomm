'use client'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import Image from 'next/image'
import { useEffect, useState, type FC } from 'react'
import { useInView } from 'react-intersection-observer'
import ChangeProductDirectionItem, {
    ProductDirection,
} from './ChangeProductDirectionItem'
import ProductItem from './ProductItem'
import ProductListTitle from './ProductListTitle'
import { useTranslations } from 'next-intl'
import useResponsive from '@/lib/useResponsive'
const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

export interface ProductsProps {
    items: Response<ResultPLP>[] | undefined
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
    const { isDesktop } = useResponsive()
    const t = useTranslations()
    const [direction, setDirection] = useState<ProductDirection>('horizontal')
    const { ref, inView } = useInView()

    useEffect(() => {
        if (!isDesktop) setDirection('vertical')
    }, [])

    useEffect(() => {
        if (inView && fetchNextPage) {
            fetchNextPage()
        }
    }, [fetchNextPage, inView])

    return (
        <div className={cn('flex w-full flex-col gap-6', className)}>
            <div className="flex w-full flex-row items-start justify-between">
                <ProductListTitle
                    productModel={''}
                    productName={''}
                    description={description}
                    title={title}
                    productCount={productCount}
                />

                <ChangeProductDirectionItem onChange={setDirection} />
            </div>

            <div className={cn('grid w-full grid-cols-12 gap-6')}>
                {items?.[0]?.result?.products?.length === 0 && (
                    <div className="col-span-12 row-span-12 flex h-full w-full flex-row items-center justify-center lg:col-span-8">
                        <Image
                            src={'/images/dashboard/NotFoundProduct.png'}
                            alt="NotFoundProduct"
                            priority={false}
                            width={500}
                            height={500}
                            className="h-[20rem] w-[20rem]"
                        />
                    </div>
                )}
                {items?.map((page) => {
                    return (
                        <>
                            {page?.result?.products?.map((item) => (
                                <ProductItem
                                    key={item.slug}
                                    className={cn(
                                        direction == 'horizontal'
                                            ? 'col-span-12 sm:col-span-6 lg:col-span-4'
                                            : 'col-span-12 lg:col-span-6'
                                    )}
                                    product={item}
                                    locale="en"
                                    direction={direction}
                                />
                            ))}
                        </>
                    )
                })}
            </div>
            {size &&
                items?.length &&
                items?.length * Number(size) < productCount && (
                    <Button
                        variant="ghost"
                        className="mx-auto"
                        ref={ref}
                        onClick={fetchNextPage}
                    >
                        {`${t('Load-more')}...`}
                    </Button>
                )}
        </div>
    )
}
export default Products
