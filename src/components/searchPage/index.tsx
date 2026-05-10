'use client'
import FilterSidebar from '@/components/productList/filters'
import { MobileFilterLayout } from '@/components/productList/filters/mobileFilterLayout'
import { FilterSearch } from 'iconsax-react'

import useFilterQuery from '@/hooks/useFilterQuery'
import useProductSearch from '@/queries/search/useProductSearch'
import { useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import RowFilterSection from '../productList/filters/rowFilterSection'
import ChangeProductDirectionItem from '../productList/products/ChangeProductDirectionItem'
import ShowProductsOnSearchPage from './ShowProductsOnSearchPage'
import ShowTitle from './ShowTitle'

function isBrandsOnlyPage(
    searchParams: URLSearchParams,
    brandsFromQuery: string[]
): boolean {
    const hasQ = !!searchParams.get('q')?.trim()
    return !hasQ && brandsFromQuery.length > 0
}

export default function Search() {
    const searchParams = useSearchParams()
    const q = searchParams.get('q') as string
    const discounted = searchParams.get('discounted')
    const url = searchParams.get('url')
    const keyword = searchParams.get('keyword')
    const { query, sort, filters } = useFilterQuery()
    const t = useTranslations()

    const isBrands = isBrandsOnlyPage(searchParams, filters.brands)
    const isDiscountedFilter =
        !!discounted && discounted === 'true'

    const {
        data: searchData,
        fetchNextPage,
        isLoading,
    } = useProductSearch({
        q,
        query,
        url,
        keyword,
        sort,
        discounted: isDiscountedFilter ? 'true' : undefined,
        enabled:
            !!q ||
            !!keyword ||
            !!url ||
            !!isBrands ||
            isDiscountedFilter,
    })
    const hasProducts =
        (searchData?.pages?.[0]?.result?.products?.length ?? 0) > 0

    const brandTitle = isBrands
        ? searchData?.pages?.[0]?.result?.filters?.brands?.[0]?.title ?? null
        : null

    return (
        <div className="grid w-full grid-cols-12 gap-2 lg:gap-6">
            {hasProducts && (
                <>
                    <div className="scroll-0 col-span-12 flex w-full flex-row items-center justify-start gap-2 overflow-auto lg:overflow-visible">
                        <div className="flex w-full flex-row items-center justify-between lg:hidden">
                            <div className="flex flex-row items-center justify-start gap-2">
                                <MobileFilterLayout
                                    className="flex flex-row justify-start lg:hidden"
                                    Arrow={true}
                                    icon={<FilterSearch className="ms-2" />}
                                >
                                    <FilterSidebar searchData={searchData} />
                                </MobileFilterLayout>
                                <RowFilterSection
                                    className="my-5 lg:flex"
                                    searchData={searchData}
                                />
                            </div>
                            <ChangeProductDirectionItem />
                        </div>
                    </div>

                    <FilterSidebar
                        className="col-span-3 hidden lg:flex"
                        searchData={searchData}
                    />
                </>
            )}

            <div
                className={`col-span-12 ${hasProducts ? 'lg:col-span-9' : 'lg:col-span-12'}`}
            >
                <div className="hidden w-full flex-row items-center justify-between gap-3 pb-4 lg:flex">
                    {hasProducts && (
                        <>
                            <ShowTitle brandTitle={brandTitle} />

                            <div className="flex flex-row justify-start gap-4">
                                <RowFilterSection
                                    className="w-min lg:flex"
                                    searchData={searchData}
                                />
                                <ChangeProductDirectionItem />
                            </div>
                        </>
                    )}
                </div>

                <ShowProductsOnSearchPage
                    className="col-span-12 pb-20 lg:col-span-9"
                    title={t('no-results-found') + (q ? `: ${q}` : '')}
                    description={t('no-results-found-description')}
                    searchData={searchData}
                    fetchNextPage={fetchNextPage}
                    isLoading={isLoading}
                />
            </div>
        </div>
    )
}
