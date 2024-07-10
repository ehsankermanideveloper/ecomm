import { FilterSearch } from 'iconsax-react'
import type { FC } from 'react'
import FilterSidebar from './filters'
import { MobileFilterLayout } from './filters/mobileFilterLayout'
import RowFilterSection from './filters/rowFilterSection'
import { FilterItem } from './filters/types'
import Products from './products'

export * from './data'

export type Product = {
    id: string
    title: string
    image: string
    rate: number
    reviews: number
    shipping: string
    discount?: number
    price?: number
    fromPrice?: number
    toPrice?: number
    currency: string
    favorite: boolean
    colors: string[]
}

export interface ProductsListProps {
    title: string
    description: string
    products: Product[]
    filters: FilterItem[]
}

const ProductsList: FC<ProductsListProps> = ({
    description,
    filters,
    products,
    title,
}) => {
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
