'use client'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useRouter } from '@/navigation'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { useEffect, type FC } from 'react'
import { useInView } from 'react-intersection-observer'

import { Response } from '@/queries/types'
import { ResultPLP } from '@/queries/productList/getProductList'
import { useSelector } from 'react-redux'
import { selectProductListCartDirection } from '@/redux/productListCartDirection/productListCartDirectionSlice'
import type { FetchNextPageOptions, InfiniteData } from '@tanstack/react-query'
import type { ProductListDataType } from '@/queries/search/useProductSearch'
import ContainerPrimary from '@/components/containers/primary'
import Breadcrumb from '@/components/breadcrumb'
import LoadingFilter from '@/components/productList/filters/Loadingfilter'
import { Skeleton } from '@/components/ui/skeleton'
import SkeletonProductList from '@/components/productList/SkeletonProductList'
import ProductGrid from '@/components/productList/products/ProductGrid'

const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE

export interface ProductsProps {
    description?: string
    title?: string
    className?: string
    searchData?: InfiniteData<ProductListDataType> | undefined
    fetchNextPage: (options?: FetchNextPageOptions) => Promise<unknown>
    isLoading: boolean
}

const ShowProductsOnSearchPage: FC<ProductsProps> = ({
    className,
    description,
    title,
    searchData,
    fetchNextPage,
    isLoading,
}) => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const q = searchParams.get('q') as string

    const t = useTranslations()

    const { ref, inView } = useInView()
    const direction = useSelector(selectProductListCartDirection)

    const activeData = searchData



    // Use initialData if available and no client data yet
    const currentData = activeData

    const productCount = currentData?.pages[0]?.pagination?.total ?? 0
    const items: Array<Response<ResultPLP>> = currentData?.pages ?? []

    const isProduct = (items?.[0]?.result?.products ?? [])?.length > 0
    const count = items?.length * Number(size)
    const isButton = size && count > 0 && count < productCount && isProduct

      useEffect(() => {
        if (!inView) return
        if (!isButton) return
        if (isLoading) return

        fetchNextPage()
    }, [inView, isButton, isLoading, fetchNextPage])

    const currentItems = items.flatMap(
        (page: Response<ResultPLP>) => page?.result?.products ?? []
    )

    if (isLoading)
        return (
            <ContainerPrimary className="relative flex flex-col lg:gap-8">
                <section className="grid grid-cols-4 gap-4">
                    <section className="col-span-4 flex flex-col gap-4">
                        <SkeletonProductList />
                    </section>
                </section>
            </ContainerPrimary>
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
                </div>
            ) : (
                <>
                    <ProductGrid items={currentItems} direction={direction} />
                </>
            )}

           {isButton && (
                <section ref={ref} className="mx-auto w-full">
                    <SkeletonProductList
                        numberOfItems={Number(size)||6}
                        className="col-span-12 px-0"
                    />
                </section>
            )}
        </div>
    )
}
export default ShowProductsOnSearchPage
