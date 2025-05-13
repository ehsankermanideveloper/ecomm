'use client'
import useFilterQuery from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import {
    ResultPLP,
    useGetProductList,
} from '@/queries/productList/getProductList'
import { FilterSearch } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, useState, type FC } from 'react'
import { SkeletonCard } from '../loading/skeleton'
import FilterSidebar from './filters'
import { MobileFilterLayout } from './filters/mobileFilterLayout'
import RowFilterSection from './filters/rowFilterSection'
import Products from './products'
import SkeletonProductList from './SkeletonProductList'
import useResponsive from '@/lib/useResponsive'

export interface ProductsListProps {
    title: string
    description: string
    search?: string
}

const ProductsList: FC<ProductsListProps> = ({ description, title }) => {
    const { slug } = useParams()
    const t = useTranslations()
    const { isDesktop } = useResponsive()

    const {
        query,
        clearPriceFilter,
        clearAllBrandFilter,
        clearAllFilters,
        filters: selectedFilters,
        sort,
        setSort,
    } = useFilterQuery()

    const { attributes, brands, price } = selectedFilters

    const { data, fetchNextPage, isLoading } = useGetProductList({
        query,
        slug: slug as string,
        sort,
    })

    const [filters, setFilters] = useState<ResultPLP['filters'] | null>(null)

    const total = data?.pages[0]?.pagination?.total ?? 0

    useEffect(() => {
        if (data?.pages[0]?.result?.filters) {
            setFilters(data?.pages[0]?.result?.filters)
        }
    }, [data])

    return (
        <>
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
                                <FilterSidebar filters={{attributes:filters?.attributes}} />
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
                        items={data?.pages}
                        description={description}
                        title={title}
                        fetchNextPage={fetchNextPage}
                    />
                )}
            </div>
        </>
    )
}
export default ProductsList
