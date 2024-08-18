'use client'
import Breadcrumb from '@/components/breadcrumb'
import FilterSidebar from '@/components/productList/filters'
import { MobileFilterLayout } from '@/components/productList/filters/mobileFilterLayout'
import RowFilterSection from '@/components/productList/filters/rowFilterSection'
import ChangeProductDirectionItem, {
    ProductDirection,
} from '@/components/productList/products/ChangeProductDirectionItem'
import ProductListTitle from '@/components/productList/products/ProductListTitle'
import searchProduct from '@/queries/search/searchProduct'
import { useQuery } from '@tanstack/react-query'
import { FilterSearch } from 'iconsax-react'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState, type FC } from 'react'

import ProductItem from '@/components/productList/products/ProductItem'
import { cn } from '@/lib/utils'
import useProductSearch from '@/hooks/search/useProductSearch'
import useFilterQuery from '@/hooks/useFilterQuery'
import Products from '@/components/productList/products'

interface SearchProps {}

const Search: FC<SearchProps> = () => {
    const searchParams = useSearchParams()

    const searchKey = searchParams.get('q')

    const { query } = useFilterQuery()

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    const { data, refetch, fetchNextPage } = useProductSearch(query)

    useEffect(() => {
        refetch()
    }, [query])

    useEffect(() => {
        console.log(data)
    }, [data])

    const filters = data?.pages[0]?.result?.filters ?? null
    const total = data?.pages[0]?.pagination?.total ?? 0

    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-8">
            <Breadcrumb className="mt-5 hidden lg:flex" data={breadcrumbData} />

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
                    <RowFilterSection />
                </div>

                <FilterSidebar
                    className="col-span-3 hidden lg:flex"
                    filters={filters}
                />
                <Products
                    productCount={total}
                    className="col-span-12 px-4 pb-20 lg:col-span-9 lg:px-0"
                    items={data?.pages}
                    description={''}
                    title={searchKey}
                    fetchNextPage={fetchNextPage}
                />
            </div>
        </div>
    )
}
export default Search
