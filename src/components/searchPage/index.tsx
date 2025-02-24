'use client'
import FilterSidebar from '@/components/productList/filters'
import { MobileFilterLayout } from '@/components/productList/filters/mobileFilterLayout'
import { FilterSearch } from 'iconsax-react'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

import ContainerPrimary from '@/components/containers/primary'
import Products from '@/components/productList/products'
import useProductSearch from '@/queries/search/useProductSearch'
import useFilterQuery from '@/hooks/useFilterQuery'
import useLoading from '@/hooks/useLoading'
import RowFilterSection from '../productList/filters/rowFilterSection'
import { useSearchByURL } from '@/queries/search/useSearchByUrl'
import SkeletonProductList from '../productList/SkeletonProductList'
import { SkeletonCard } from '../loading/skeleton'

export default function Search() {
    const [sort, setSort] = useState('')

    const searchParams = useSearchParams()
    const { setLoading } = useLoading()
    const q = searchParams.get('q')
    const url = searchParams.get('url')

    const { query } = useFilterQuery()

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    const { data, fetchNextPage, isLoading, hasNextPage } = useProductSearch({
        q,
        query,
        url,
        sort,
    })

    const filters = data?.pages?.[0]?.result?.filters ?? null
    const total = data?.pages[0]?.pagination?.total ?? 0

    return (
        <ContainerPrimary className="relative flex flex-col gap-8">
            {/* <Breadcrumb className="mt-5 hidden lg:flex" data={breadcrumbData} /> */}

            <div className="grid w-full grid-cols-12 gap-6">
                <div className="scroll-0 col-span-12 flex w-full flex-row items-center justify-start gap-2 overflow-auto lg:overflow-visible">
                    <MobileFilterLayout
                        text="Filters(2)"
                        className="flex flex-row justify-start lg:hidden"
                        title="Sort and Filters"
                        Arrow={true}
                        icon={<FilterSearch className="ms-2" />}
                    >
                        <FilterSidebar filters={filters} />
                    </MobileFilterLayout>
                    <RowFilterSection
                        className="my-5 hidden lg:flex"
                        currentSort={data?.pages?.[0]?.result?.sort?.current}
                        onSelectSort={setSort}
                        sortOptions={data?.pages?.[0].result?.sortOptions}
                    />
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
