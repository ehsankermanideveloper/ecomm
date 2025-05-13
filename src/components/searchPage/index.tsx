'use client'
import FilterSidebar from '@/components/productList/filters'
import { MobileFilterLayout } from '@/components/productList/filters/mobileFilterLayout'
import { FilterSearch } from 'iconsax-react'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'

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

export default function Search() {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const searchParams = useSearchParams()
    const q = searchParams.get('q') as string
    const url = searchParams.get('url') as string
    const keyword = searchParams.get('keyword') as string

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
        <ContainerPrimary className="relative flex flex-col gap-8">
            {/* <Breadcrumb className="mt-5 hidden lg:flex" data={breadcrumbData} /> */}

            <div className="grid w-full grid-cols-12 gap-6">
                <div className="scroll-0 col-span-12 flex w-full flex-row items-center justify-start gap-2 overflow-auto lg:overflow-visible">
                    {!isDesktop ? (
                        <>
                            <MobileFilterLayout
                                text={`${t('filters')} (${attributes.length})`}
                                className="flex flex-row justify-start lg:hidden"
                                title={t('sort-and-filters')}
                                Arrow={true}
                                icon={<FilterSearch className="ms-2" />}
                                selected={attributes.length > 0}
                                clear={clearAllFilters}
                            >
                                <FilterSidebar
                                    filters={{
                                        attributes: filters?.attributes,
                                    }}
                                />
                            </MobileFilterLayout>
                            <MobileFilterLayout
                                text={
                                    price
                                        ? `$${price?.min}-$${price?.max}`
                                        : t('price')
                                }
                                className={cn(
                                    'flex flex-row justify-start lg:hidden'
                                )}
                                title={t('what-price-range')}
                                Arrow={true}
                                icon={<FilterSearch className="ms-2" />}
                                selected={
                                    price?.max
                                        ? true
                                        : false || price?.min
                                          ? true
                                          : false
                                }
                                clear={clearPriceFilter}
                            >
                                <FilterSidebar
                                    priceRange={filters?.priceRange}
                                />
                            </MobileFilterLayout>
                            <MobileFilterLayout
                                text={`${t('brands')} (${brands?.length})`}
                                className="flex flex-row justify-start lg:hidden"
                                title={t('brands')}
                                Arrow={true}
                                icon={<FilterSearch className="ms-2" />}
                                selected={brands?.length > 0}
                                clear={clearAllBrandFilter}
                            >
                                <FilterSidebar brands={filters?.brands} />
                            </MobileFilterLayout>
                        </>
                    ) : (
                        <RowFilterSection
                            className="my-5 hidden lg:flex"
                            currentSort={
                                data?.pages?.[0]?.result?.sort?.current
                            }
                            onSelectSort={setSort}
                            sortOptions={data?.pages?.[0].result?.sortOptions}
                        />
                    )}
                </div>
                {isDesktop && (
                    <RowFilterSection
                        className="col-span-12 flex w-full lg:hidden"
                        currentSort={data?.pages?.[0]?.result?.sort?.current}
                        onSelectSort={setSort}
                        sortOptions={data?.pages?.[0].result?.sortOptions}
                    />
                )}
                {/* {isLoading ? (
                    <SkeletonCard className="col-span-3 my-0 h-96" />
                ) : (
                    <FilterSidebar
                        className="col-span-3 hidden lg:flex"
                        filters={filters}
                    />
                )} */}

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
                    <Products
                        productCount={total}
                        className="col-span-12 px-4 pb-20 lg:col-span-9 lg:px-0"
                        items={data?.pages ?? []}
                        description={''}
                        title={q ?? ''}
                        fetchNextPage={fetchNextPage}
                    />
                )}
            </div>
        </ContainerPrimary>
    )
}
