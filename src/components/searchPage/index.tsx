'use client'
import FilterSidebar from '@/components/productList/filters'
import { MobileFilterLayout } from '@/components/productList/filters/mobileFilterLayout'
import { FilterSearch } from 'iconsax-react'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

import ContainerPrimary from '@/components/containers/primary'
import Products from '@/components/productList/products'
import useFilterQuery from '@/hooks/useFilterQuery'
import useProductSearch from '@/queries/search/useProductSearch'
import { SkeletonCard } from '../loading/skeleton'
import RowFilterSection from '../productList/filters/rowFilterSection'
import SkeletonProductList from '../productList/SkeletonProductList'
import { useTranslations } from 'next-intl'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import ChangeProductDirectionItem, {
    ProductDirection,
} from '../productList/products/ChangeProductDirectionItem'
import ProductListTitle from '../productList/products/ProductListTitle'

export default function Search() {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const searchParams = useSearchParams()
    const q = searchParams.get('q') as string
    const url = searchParams.get('url') as string
    const keyword = searchParams.get('keyword') as string

    const [direction, setDirection] = useState<ProductDirection>('horizontal')

    useEffect(() => {
        if (!isDesktop) setDirection('vertical')
    }, [])

    const {
        query,
        clearPriceFilter,
        clearAllBrandFilter,
        clearAllFilters,
        filters: selectedFilters,
        sort,
        setSort,
    } = useFilterQuery()

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    const { data, fetchNextPage, isLoading, hasNextPage } = useProductSearch({
        q,
        query,
        url,
        keyword,
        sort,
    })

    const { attributes, brands, price } = selectedFilters

    const filters = data?.pages?.[0]?.result?.filters ?? null
    const total = data?.pages[0]?.pagination?.total ?? 0

    return (
        <>
            <div className="grid w-full grid-cols-12 gap-6">
                <div className="scroll-0 col-span-12 flex w-full flex-row items-center justify-start gap-2 overflow-auto lg:overflow-visible">
                    {!isDesktop && (
                        <div className="flex w-full flex-row items-center justify-between">
                            <div className="flex flex-row items-center justify-start gap-4">
                                <MobileFilterLayout
                                    text={`${t('filters')} (${attributes.length + brands?.length})`}
                                    className="flex flex-row justify-start lg:hidden"
                                    title={t('filters')}
                                    Arrow={true}
                                    icon={<FilterSearch className="ms-2" />}
                                    selected={
                                        attributes.length + brands?.length > 0
                                    }
                                    clear={clearAllFilters}
                                >
                                    <FilterSidebar filters={filters} />
                                </MobileFilterLayout>
                                <RowFilterSection
                                    className="my-5 lg:flex"
                                    currentSort={
                                        data?.pages?.[0]?.result?.sort?.current
                                    }
                                    onSelectSort={setSort}
                                    sortOptions={
                                        data?.pages?.[0].result?.sortOptions
                                    }
                                />
                            </div>
                            <ChangeProductDirectionItem
                                onChange={setDirection}
                                value={direction}
                            />
                        </div>
                    )}
                </div>

                {isLoading ? (
                    <SkeletonCard className="col-span-3 my-0 h-96" />
                ) : (
                    <FilterSidebar
                        className="col-span-3 hidden lg:flex"
                        filters={filters}
                    />
                )}

                {isLoading ? (
                    <SkeletonProductList className="col-span-12 px-4 pb-20 lg:col-span-9 lg:px-0" />
                ) : (
                    <div className="col-span-12 lg:col-span-9">
                        {isDesktop && (
                            <div className="flex w-full flex-row items-center justify-between gap-3 pb-4">
                                <ProductListTitle
                                    productModel={''}
                                    productName={''}
                                    description={''}
                                    title={q}
                                    productCount={total}
                                />
                                <div className="flex flex-row justify-start gap-4">
                                    <RowFilterSection
                                        className="w-min lg:flex"
                                        currentSort={
                                            data?.pages?.[0]?.result?.sort
                                                ?.current
                                        }
                                        onSelectSort={setSort}
                                        sortOptions={
                                            data?.pages?.[0].result?.sortOptions
                                        }
                                    />
                                    <ChangeProductDirectionItem
                                        onChange={setDirection}
                                        value={direction}
                                    />
                                </div>
                            </div>
                        )}

                        <Products
                            direction={direction}
                            productCount={total}
                            className="col-span-12 px-4 pb-20 lg:col-span-9 lg:px-0"
                            items={data?.pages}
                            description={''}
                            title={''}
                            fetchNextPage={fetchNextPage}
                        />
                    </div>
                )}
            </div>
        </>
    )
}
