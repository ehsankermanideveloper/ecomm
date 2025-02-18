'use client'
import FilterSidebar from '@/components/productList/filters'
import { MobileFilterLayout } from '@/components/productList/filters/mobileFilterLayout'
import { FilterSearch } from 'iconsax-react'
import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

import ContainerPrimary from '@/components/containers/primary'
import Products from '@/components/productList/products'
import useProductSearch from '@/queries/search/useProductSearch'
import useFilterQuery from '@/hooks/useFilterQuery'
import useLoading from '@/hooks/useLoading'
import RowFilterSection from '../productList/filters/rowFilterSection'

export default function Search() {
    const searchParams = useSearchParams()
    const { setLoading } = useLoading()
    const searchKey = searchParams.get('q')

    const { query } = useFilterQuery()

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    const { data, refetch, fetchNextPage, isLoading, hasNextPage } =
        useProductSearch(
            `${searchKey ? `q=${searchKey}` : ''}${query ? `&${query}` : ''}`
        )

    useEffect(() => {
        refetch()
    }, [query])

    useEffect(() => {
        setLoading(isLoading)
    }, [isLoading])

    const filters = data?.pages?.[0]?.result?.filters ?? null
    const sortOptions = data?.pages?.[0]?.result?.sortOptions
    const total = data?.pages[0]?.pagination?.total ?? 0

    // if (total === 0)
    //     return (
    //         <div className="m-auto flex min-h-[70vh] flex-col items-center justify-center">
    //             <img
    //                 src="/images/dashboard/placeholder-order.svg"
    //                 className="h-96 w-96"
    //             />
    //             <p className="text-3xl font-semibold text-black">
    //                 Not found any product please change your search
    //             </p>
    //         </div>
    //     )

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
                    <RowFilterSection sortOptions={sortOptions ?? []} />
                </div>

                <FilterSidebar
                    className="col-span-3 hidden lg:flex"
                    filters={filters}
                />
                <Products
                    productCount={total}
                    className="col-span-12 px-4 pb-20 lg:col-span-9 lg:px-0"
                    items={data?.pages ?? []}
                    description={''}
                    title={searchKey ?? ''}
                    fetchNextPage={fetchNextPage}
                />
            </div>
        </ContainerPrimary>
    )
}
