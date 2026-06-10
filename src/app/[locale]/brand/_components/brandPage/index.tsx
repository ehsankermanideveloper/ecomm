'use client'

import { FilterSearch } from 'iconsax-react'

import Breadcrumb, { type BreadcrumbItem } from '@/components/breadcrumb'
import { MobileFilterLayout } from '@/components/productList/filters/mobileFilterLayout'
import ChangeProductDirectionItem from '@/components/productList/products/ChangeProductDirectionItem'
import useFilterQuery from '@/hooks/useFilterQuery'
import { normalizeRouteSlug } from '@/lib/normalizeRouteSlug'
import type { ResultPLP } from '@/queries/productList/getProductList'
import type { Response } from '@/queries/types'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import useBrandSearch from '../api'
import FilterSidebar from '../productList/filters'
import LoadingFilter from '../productList/filters/Loadingfilter'
import RowFilterSection from '../productList/filters/rowFilterSection'
import ShowProductsOnSearchPage from './ShowProductsOnSearchPage'
import ShowTitle from './ShowTitle'

type BrandPageProps = {
    title: string
    breadcrumbData?: BreadcrumbItem[]
    initialData?: Response<ResultPLP>
    initialFetchSort?: string
}

export default function BrandPage({
    title,
    breadcrumbData = [],
    initialData,
    initialFetchSort = '',
}: BrandPageProps) {
    const { slug: rawSlug } = useParams()
    const slug = rawSlug ? normalizeRouteSlug(String(rawSlug)) : ''

    const { sort, query } = useFilterQuery()
    const t = useTranslations()

    const canUseServerFirstPage =
        Boolean(initialData?.result) &&
        (sort || '') === (initialFetchSort || '')

    const {
        data: searchData,
        fetchNextPage,
        isLoading,
    } = useBrandSearch({
        query,
        slug,
        initialData: canUseServerFirstPage ? initialData : undefined,
    })

    const hasProducts =
        (searchData?.pages?.[0]?.result?.products?.length ?? 0) > 0

    return (
        <div className="my-4 grid w-full grid-cols-12 gap-2 lg:gap-6">
            <Breadcrumb
                className="col-span-12 my-2 lg:my-4"
                data={breadcrumbData}
            />
            <>
                <div className="scroll-0 col-span-12 flex w-full flex-col items-start justify-start gap-1 overflow-auto lg:hidden">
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
                                className="my-0 lg:flex"
                                searchData={searchData}
                            />
                        </div>
                        <ChangeProductDirectionItem />
                    </div>
                </div>

                {isLoading ? (
                    <section className="col-span-3 mt-10 hidden lg:flex">
                        <LoadingFilter />
                    </section>
                ) : (
                    <FilterSidebar
                        className="col-span-3 hidden lg:flex"
                        searchData={searchData}
                    />
                )}
            </>

            <div className={`col-span-12 lg:col-span-9`}>
                <div className="hidden w-full flex-row items-center justify-between gap-3 pb-4 lg:flex">
                    <ShowTitle brandTitle={title} />

                    <div className="my-5 flex flex-row justify-start gap-4">
                        <RowFilterSection
                            className="w-min lg:flex"
                            searchData={searchData}
                        />
                        <ChangeProductDirectionItem />
                    </div>
                </div>

                <ShowProductsOnSearchPage
                    className="col-span-12 pb-20 lg:col-span-9"
                    title={title}
                    description={t('no-results-found-description')}
                    searchData={searchData}
                    fetchNextPage={fetchNextPage}
                    isLoading={isLoading}
                />
            </div>
        </div>
    )
}
