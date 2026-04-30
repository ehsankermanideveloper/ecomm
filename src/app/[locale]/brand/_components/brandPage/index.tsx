'use client'

import { FilterSearch } from 'iconsax-react'

import useFilterQuery from '@/hooks/useFilterQuery'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import useBrandSearch from '../api'
import { MobileFilterLayout } from '@/components/productList/filters/mobileFilterLayout'
import FilterSidebar from '../productList/filters'
import RowFilterSection from '../productList/filters/rowFilterSection'
import ChangeProductDirectionItem from '@/components/productList/products/ChangeProductDirectionItem'
import ShowTitle from './ShowTitle'
import ShowProductsOnSearchPage from './ShowProductsOnSearchPage'

type BrandPageProps = {
    title: string
}

export default function BrandPage({ title }: BrandPageProps) {
    const { slug } = useParams()

    const { sort } = useFilterQuery()
    const t = useTranslations()

    const {
        data: searchData,
        fetchNextPage,
        isLoading,
    } = useBrandSearch({ slug: slug as string, sort })

    const hasProducts =
        (searchData?.pages?.[0]?.result?.products?.length ?? 0) > 0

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
                    {
                        <>
                            <ShowTitle brandTitle={title} />

                            <div className="flex flex-row justify-start gap-4">
                                <RowFilterSection
                                    className="w-min lg:flex"
                                    searchData={searchData}
                                />
                                <ChangeProductDirectionItem />
                            </div>
                        </>
                    }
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
