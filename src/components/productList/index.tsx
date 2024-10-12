'use client'
import useFilterQuery from '@/hooks/useFilterQuery'
import {
    ResultPLP,
    useGetProductList,
} from '@/queries/productList/getProductList'
import { FilterSearch } from 'iconsax-react'
import { useEffect, useRef, useState, type FC } from 'react'
import FilterSidebar from './filters'
import { MobileFilterLayout } from './filters/mobileFilterLayout'
import RowFilterSection from './filters/rowFilterSection'
import Products from './products'
import useLoading from '@/hooks/useLoading'
import { cn } from '@/lib/utils'

export type Product = {
    title: string
    productId: string
    slug: string
    instanceCount: string
    colorOptions: string[]
    gallery: {
        url: string
        fileId: string
    }[]
    review: {
        avg: number
        count: number
    }
    price: {
        min: number
        max: number
    }
}

export interface ProductsListProps {
    title: string
    description: string
    slug: string
    search?: string
}

const ProductsList: FC<ProductsListProps> = ({ description, title, slug }) => {
    const { query } = useFilterQuery()
    const { setLoading } = useLoading()
    const { filters: selectedFilters } = useFilterQuery()
    const { attributes, brands, price } = selectedFilters

    const { data, refetch, fetchNextPage, isLoading } = useGetProductList({
        query,
        slug,
    })

    const [filters, setFilters] = useState<ResultPLP['filters']>(null)

    useEffect(() => {
        refetch()
    }, [query])

    useEffect(() => {
        setLoading(isLoading)
    }, [isLoading])

    const total = data?.pages[0]?.pagination?.total ?? 0

    useEffect(() => {
        if (data?.pages[0]?.result?.filters) {
            setFilters(data?.pages[0]?.result?.filters)
        }
    }, [data])

    return (
        <div className="grid w-full grid-cols-12 gap-6">
            <div className="scroll-0 col-span-12 flex w-full flex-row items-center justify-start gap-2 overflow-auto lg:overflow-visible">
                <MobileFilterLayout
                    text={`Filters (${attributes.length + brands.length})`}
                    className="flex flex-row justify-start lg:hidden"
                    title="Sort and Filters"
                    Arrow={true}
                    icon={<FilterSearch className="ms-2" />}
                    selected={attributes.length > 0 || brands.length > 0}
                >
                    <FilterSidebar filters={filters} />
                </MobileFilterLayout>
                <MobileFilterLayout
                    text={
                        price.min || price.max
                            ? `$${price?.max}-$${price.min}`
                            : 'Price'
                    }
                    className={cn('flex flex-row justify-start lg:hidden')}
                    title="Sort and Filters"
                    Arrow={true}
                    icon={<FilterSearch className="ms-2" />}
                    selected={
                        price?.max ? true : false || price?.min ? true : false
                    }
                >
                    <FilterSidebar priceRange={filters?.priceRange} />
                </MobileFilterLayout>
                <MobileFilterLayout
                    text={`Brands (${brands?.length})`}
                    className="flex flex-row justify-start lg:hidden"
                    title="Sort and Filters"
                    Arrow={true}
                    icon={<FilterSearch className="ms-2" />}
                    selected={brands.length > 0}
                >
                    <FilterSidebar brands={filters?.brands} />
                </MobileFilterLayout>
                {/* <RowFilterSection /> */}
            </div>

            <FilterSidebar
                className="col-span-3 hidden lg:flex"
                filters={filters}
            />
            <Products
                productCount={total}
                className="col-span-12 px-4 pb-20 lg:col-span-9 lg:px-0"
                items={data?.pages}
                description={description}
                title={title}
                fetchNextPage={fetchNextPage}
            />
        </div>
    )
}
export default ProductsList
