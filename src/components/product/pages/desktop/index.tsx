import ContainerPrimary from '@/components/containers/primary'
import InformationProduct from '@/components/product/info'
import SliderProduct from '@/components/sliders/product'
import { Suspense } from 'react'
import RelatedProduct from '../../relatedProduct'

import Breadcrumb from '@/components/breadcrumb'
import Divider from '@/components/divider'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import ProductReviews from '../productReviews'
import AddToBasketCard from './components/AddToBasketCard'
import MarketingOptions from './components/MarketingOptions'
import AboutProduct from '../../aboutProduct'
import Sellers from '../../sellers'
import ProductData from './components/ProductData'
interface ProductPageDesktopProps {
    productSSR?: GetProductBySlugResult
}
export default function ProductPageDesktop({
    productSSR,
}: ProductPageDesktopProps) {
    console.log(productSSR)
    const { product, suggestedInstance } = useProductData()

    return (
        <section className="grid grid-cols-12 px-16">
            <div className="col-span-12 py-6">
                <Breadcrumb
                    data={
                        product?.category?.hiararchyCategories?.map(
                            (category) => ({
                                title: category.name,
                                url: `/search/${category.slug}`,
                            })
                        ) ?? []
                    }
                />
            </div>

            <div
                id="right-container"
                className="col-span-7 flex flex-col gap-12"
            >
                <div className="h-[600px] w-full bg-[#F2F2F2]" />

                <ProductData />
            </div>

            <div id="left-container" className="col-span-5"></div>
        </section>
    )
}
