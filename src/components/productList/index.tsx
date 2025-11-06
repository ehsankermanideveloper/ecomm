'use client'
import useFilterQuery from '@/hooks/useFilterQuery'
import useResponsive from '@/lib/useResponsive'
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
import ChangeProductDirectionItem, {
    ProductDirection,
} from './products/ChangeProductDirectionItem'
import ProductListTitle from './products/ProductListTitle'
import SkeletonProductList from './SkeletonProductList'
import Breadcrumb from '../breadcrumb'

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
        clearAllFilters,
        filters: selectedFilters,
        sort,
        setSort,
    } = useFilterQuery()

    const { attributes, brands } = selectedFilters

    const [direction, setDirection] = useState<ProductDirection>('horizontal')

    useEffect(() => {
        if (!isDesktop) setDirection('vertical')
    }, [])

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
        <div className="flex flex-col">
            <Breadcrumb
                className="mt-6 px-4"
                data={
                    data?.pages[0]?.result?.category?.hiararchyCategories?.map(
                        (category) => ({
                            title: category.name,
                            url: `/search/${category.slug}`,
                        })
                    ) ?? []
                }
            />
            <div className="grid w-full grid-cols-12 gap-2">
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
                                    title={
                                        data?.pages?.[0].result?.category
                                            .name || ''
                                    }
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
                            description={description}
                            title={title}
                            fetchNextPage={fetchNextPage}
                        />
                    </div>
                )}
            </div>
        </div>
    )
}
export default ProductsList
