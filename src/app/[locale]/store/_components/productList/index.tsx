import { MobileFilterLayout } from '@/components/productList/filters/mobileFilterLayout'
import ChangeProductDirectionItem from '@/components/productList/products/ChangeProductDirectionItem'
import ProductListTitle from '@/components/productList/products/ProductListTitle'
import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import { Label } from '@radix-ui/react-label'
import { FilterSearch } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { type FC } from 'react'
import Search from '../Search'
import FilterSidebar from './filters'
import RowFilterSection from './filters/rowFilterSection'
import Products from './product'

export interface ProductsListProps {
    title?: string
    titleFilter?: string
    description: string
    search?: string
    storeId?: string
    initialData?: Response<ResultPLP>
    initialFilters?: any
}

const ProductsList: FC<ProductsListProps> = ({
    description,
    title = '',
    initialData,
    initialFilters,
    titleFilter,
    storeId,
    search,
}) => {
    const t = useTranslations()
    return (
        <>
            <div className="grid w-full grid-cols-12 gap-3">
                <div className="scroll-0 col-span-12 flex w-full flex-row items-center justify-start gap-2 overflow-auto lg:overflow-visible">
                    <div className="flex w-full flex-row items-center justify-between lg:hidden">
                        <div className="flex flex-row items-center justify-start gap-2">
                            <MobileFilterLayout
                                className="flex flex-row justify-start lg:hidden"
                                Arrow={true}
                                icon={<FilterSearch className="ms-2" />}
                            >
                                <FilterSidebar
                                    initialFilters={initialFilters}
                                    title={titleFilter}
                                    storeId={storeId}
                                />
                            </MobileFilterLayout>
                            <RowFilterSection
                                className="my-0 lg:flex"
                                data={initialData}
                                storeId={storeId}
                            />
                        </div>
                        <ChangeProductDirectionItem />
                    </div>
                </div>

                <div className="col-span-3 hidden pe-6 lg:block">
                    <div className="mb-6 flex-col lg:flex">
                        <Search
                            queryName="search"
                            className="overflow-hidden rounded-lg bg-grayscale-50 [&_section]:w-full [&_section]:border-none"
                        />
                    </div>
                    <FilterSidebar
                        className=""
                        initialFilters={initialFilters}
                        title={titleFilter}
                        storeId={storeId}
                    />
                </div>

                <div className="col-span-12 lg:col-span-9">
                    <div className="flex w-full flex-row items-center justify-between gap-3 pb-4">
                        <ProductListTitle
                            productModel={''}
                            productName={''}
                            description={''}
                            title={title}
                        />
                        <div className="hidden flex-row justify-start gap-4 lg:flex">
                            <RowFilterSection
                                className="w-min lg:flex"
                                data={initialData}
                                storeId={storeId}
                            />
                            <ChangeProductDirectionItem />
                        </div>
                    </div>

                    {/* {initialData?.result?.products?.length ? (
                    <ProductGrid items={initialData.result.products} />
                ) : null} */}

                    <Products
                        className="col-span-12 px-0 pb-20 lg:col-span-9 lg:px-0"
                        description={description}
                        initialData={initialData}
                        storeId={storeId}
                    />
                </div>
            </div>
        </>
    )
}
export default ProductsList
