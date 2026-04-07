'use client'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useRouter } from '@/navigation'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { useEffect, type FC } from 'react'
import { useInView } from 'react-intersection-observer'

import { ResultPLP } from '@/queries/productList/getProductList'
import type { ProductListDataType } from '@/queries/search/useProductSearch'
import { Response } from '@/queries/types'
import { selectProductListCartDirection } from '@/redux/productListCartDirection/productListCartDirectionSlice'
import { useAppSelector } from '@/redux/store'
import type { FetchNextPageOptions, InfiniteData } from '@tanstack/react-query'
import SkeletonProductList from '../productList/SkeletonProductList'
import ProductGrid from '../productList/products/ProductGrid'
const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

export interface ProductsProps {
    description?: string
    title?: string
    className?: string
    initialData?: Response<ResultPLP> | null
    hasInitialProducts?: boolean
    searchData?: InfiniteData<ProductListDataType> | undefined
    fetchNextPage: (options?: FetchNextPageOptions) => Promise<unknown>
    isLoading: boolean
}

const ShowProductsOnSearchPage: FC<ProductsProps> = ({
    className,
    description,
    title,
    initialData,
    hasInitialProducts,
    searchData,
    fetchNextPage,
    isLoading,
}) => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const q = searchParams.get('q') as string

    const t = useTranslations()

    const { ref, inView } = useInView()
    const direction = useAppSelector(selectProductListCartDirection)

    const activeData = searchData

    useEffect(() => {
        if (inView) fetchNextPage()
    }, [inView, fetchNextPage])

    // Use initialData if available and no client data yet
    const currentData = activeData?.pages?.length
        ? activeData
        : initialData
          ? { pages: [initialData] }
          : activeData

    const productCount = currentData?.pages[0]?.pagination?.total ?? 0
    const items: Array<Response<ResultPLP>> = currentData?.pages ?? []

    const isProduct = (items?.[0]?.result?.products ?? [])?.length > 0
    const count = items?.length * Number(size)
    const isButton = size && count > 0 && count < productCount && isProduct

    const currentItems = items.flatMap(
        (page: Response<ResultPLP>) => page?.result?.products ?? []
    )

    if (isLoading && !initialData)
        return (
            <SkeletonProductList className="col-span-12 px-0 pb-20 lg:col-span-9 lg:px-0" />
        )

    return (
        <div className={cn('flex w-full flex-col gap-2', className)}>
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
                        {title || t('noResultsSearch', { q })}
                    </p>
                    <p className="text-sm font-medium text-grayscale-700">
                        {description || t('noResultsSearchDescription')}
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
                <ProductGrid items={currentItems} direction={direction} />
            )}

            {isButton && (
                <Button
                    variant="ghost"
                    className="mx-auto"
                    ref={ref}
                    onClick={() => fetchNextPage()}
                >
                    {`${t('Load-more')}...`}
                </Button>
            )}
        </div>
    )
}
export default ShowProductsOnSearchPage
