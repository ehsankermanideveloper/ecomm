import type { FC } from 'react'
import FilterSidebar from './filtersSidebar'
import Products from './products'
import { FilterItem } from './filtersSidebar/types'
import { MobileFilterLayout } from './filtersSidebar/mobileFilterLayout'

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
        <div className="grid grid-cols-12 gap-6">
            <MobileFilterLayout
                className="col-span-12 flex flex-row justify-start lg:hidden"
                filters={filters}
            />
            <FilterSidebar
                className="col-span-3 hidden lg:flex"
                filters={filters}
            />
            <Products
                className="col-span-12 px-4 lg:col-span-9 lg:px-0"
                items={products}
                description={description}
                title={title}
            />
        </div>
    )
}
export default ProductsList
