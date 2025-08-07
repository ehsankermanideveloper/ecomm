'use client'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, type FC } from 'react'
import { useInView } from 'react-intersection-observer'
import { ProductDirection } from './ChangeProductDirectionItem'
import ProductItem from './ProductItem'
import { useSearchParams } from 'next/navigation'
import { useRouter } from '@/navigation'
import useQueryParams from '@/hooks/useQueryParams'
const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

export interface ProductsProps {
    items: Response<ResultPLP>[] | undefined
    description: string
    title: string
    className?: string
    productCount: number
    fetchNextPage?: () => void
    direction?: ProductDirection
}

const Products: FC<ProductsProps> = ({
    items = [],
    className,
    productCount,
    fetchNextPage,
    direction,
}) => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const query = searchParams.get('q') as string
    const t = useTranslations()

    const { ref, inView } = useInView()

    useEffect(() => {
        if (inView) fetchNextPage?.()
    }, [inView])

    const isProduct = (items?.[0]?.result?.products ?? [])?.length > 0
    const count = items?.length * Number(size)
    const isButton = size && count > 0 && count < productCount && isProduct

    return (
        <div className={cn('flex w-full flex-col gap-6', className)}>
            {!isProduct ? (
                <div className="flex flex-col items-center justify-center gap-4">
                    <Image
                        src={'/images/dashboard/NotFoundProduct.png'}
                        alt="NotFoundProduct"
                        priority={false}
                        width={350}
                        height={280}
                    />
                    <p className="text-xl font-semibold text-grayscale-950">
                        {t('noResultsSearch', { query })}
                    </p>
                    <p className="text-sm font-medium text-grayscale-700">
                        {t('noResultsSearchDescription')}
                    </p>

                    <Button
                        type="button"
                        className="mt-4 rounded-lg bg-primary-600 px-4 py-2 text-base font-semibold"
                        onClick={() => router.replace('/', { scroll: true })}
                    >
                        {t('go-to-home')}
                    </Button>

                    {/* <Button
                        type="button"
                        variant={'link'}
                        className="text-base font-semibold text-primary-600 underline"
                        onClick={() => router.push('/search')}
                    >
                        {t('see-all-departments')}
                    </Button> */}
                </div>
            ) : (
                <div className={cn('grid w-full grid-cols-12 gap-6')}>
                    {items?.map((page) =>
                        page?.result?.products?.map((item) => (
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
                        ))
                    )}
                </div>
            )}

            {isButton && (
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
