'use client'
import FilterSidebar from '@/components/productList/filters'
import { MobileFilterLayout } from '@/components/productList/filters/mobileFilterLayout'
import { FilterSearch } from 'iconsax-react'
import { useSearchParams } from 'next/navigation'

import Products from '@/components/productList/products'
import useResponsive from '@/lib/useResponsive'
import RowFilterSection from '../productList/filters/rowFilterSection'
import ChangeProductDirectionItem from '../productList/products/ChangeProductDirectionItem'
import ProductListTitle from '../productList/products/ProductListTitle'
import ShowProductsOnSearchPage from './ShowProductsOnSearchPage'

export default function Search() {
    const { isDesktop } = useResponsive()
    const searchParams = useSearchParams()
    const q = searchParams.get('q') as string

    return (
        <>
            <div className="grid w-full grid-cols-12 gap-6">
                <div className="scroll-0 col-span-12 flex w-full flex-row items-center justify-start gap-2 overflow-auto lg:overflow-visible">
                    {!isDesktop && (
                        <div className="flex w-full flex-row items-center justify-between">
                            <div className="flex flex-row items-center justify-start gap-4">
                                <MobileFilterLayout
                                    className="flex flex-row justify-start lg:hidden"
                                    Arrow={true}
                                    icon={<FilterSearch className="ms-2" />}
                                >
                                    <FilterSidebar />
                                </MobileFilterLayout>
                                <RowFilterSection className="my-5 lg:flex" />
                            </div>
                            <ChangeProductDirectionItem />
                        </div>
                    )}
                </div>

                <FilterSidebar className="col-span-3 hidden lg:flex" />

                <div className="col-span-12 lg:col-span-9">
                    {isDesktop && (
                        <div className="flex w-full flex-row items-center justify-between gap-3 pb-4">
                            <ProductListTitle
                                productModel={''}
                                productName={''}
                                description={''}
                                title={q}
                            />
                            <div className="flex flex-row justify-start gap-4">
                                <RowFilterSection className="w-min lg:flex" />
                                <ChangeProductDirectionItem />
                            </div>
                        </div>
                    )}

                    <ShowProductsOnSearchPage
                        className="col-span-12 px-4 pb-20 lg:col-span-9 lg:px-0"
                        description={''}
                    />
                </div>
            </div>
        </>
    )
}
