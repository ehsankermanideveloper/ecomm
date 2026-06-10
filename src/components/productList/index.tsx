import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import { FilterSearch } from 'iconsax-react'
import { type FC } from 'react'
import FilterSidebar from './filters'
import { MobileFilterLayout } from './filters/mobileFilterLayout'
import RowFilterSection from './filters/rowFilterSection'
import Products from './products'
import ChangeProductDirectionItem from './products/ChangeProductDirectionItem'
import ProductListTitle from './products/ProductListTitle'

export interface ProductsListProps {
    title?: string
    titleFilter?: string
    description: string
    search?: string
    initialData?: Response<ResultPLP>
    initialFilters?: any
}

const ProductsList: FC<ProductsListProps> = ({
    description,
    title = '',
    initialData,
    initialFilters,
    titleFilter,
}) => {
    return (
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
                            />
                        </MobileFilterLayout>
                        <RowFilterSection className="my-0 lg:flex" />
                    </div>
                    <ChangeProductDirectionItem />
                </div>
            </div>

            <FilterSidebar
                className="col-span-3 hidden lg:flex"
                initialFilters={initialFilters}
                title={titleFilter}
            />

            <section className="col-span-12 lg:col-span-9">
                <div className="flex w-full flex-row items-center justify-between gap-3 pb-4">
                    <ProductListTitle
                        productModel={''}
                        productName={''}
                        description={''}
                        title={title}
                    />
                    <div className="hidden flex-row justify-start gap-4 lg:flex">
                        <RowFilterSection className="w-min lg:flex" />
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
                />
            </section>
        </div>
    )
}
export default ProductsList
