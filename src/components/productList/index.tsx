import { FilterSearch } from 'iconsax-react'
import type { FC } from 'react'
import FilterSidebar from './filters'
import { MobileFilterLayout } from './filters/mobileFilterLayout'
import RowFilterSection from './filters/rowFilterSection'
import { FilterItem, Filters } from './filters/types'
import Products from './products'

export * from './data'

export type Product = {
    title: string
    productId: string
    slug: string
    instanceCount: string
    colorOptions: string[]
    gallery: [
        {
            url: string
            fileId: string
        },
    ]
    price: {
        min: number
        max: number
    }
}

export interface ProductsListProps {
    title: string
    description: string
    products: Product[]
    filters: Filters
}

const ProductsList: FC<ProductsListProps> = ({
    description,
    filters,
    products,
    title,
}) => {
    console.log({ filters, products })
    return (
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
                className="col-span-12 px-4 pb-20 lg:col-span-9 lg:px-0"
                items={products}
                description={description}
                title={title}
            />
        </div>
    )
}
export default ProductsList
