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
interface ProductPageDesktopProps {
    productSSR?: GetProductBySlugResult
}
export default function ProductPageDesktop({
    productSSR,
}: ProductPageDesktopProps) {
    const { product, suggestedInstance } = useProductData()
    const breadcrumbData = [
        {
            title: product?.category?.name ?? 'Category Name',
            url: `/search/${product?.category?.slug}`,
        },
    ]
    return (
        <div className="">
            <ContainerPrimary className="mt-10 flex flex-col justify-start gap-5">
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
                <div className="grid grid-cols-12 gap-2">
                    <SliderProduct
                        className="col-span-4"
                        galleries={productSSR?.product?.galleries}
                    />
                    <InformationProduct
                        className="col-span-4 w-full xl:col-span-5"
                        productSSR={productSSR}
                    />

                    <AddToBasketCard
                        className="sticky top-10 col-span-4 h-fit xl:col-span-3"
                        productSSR={productSSR}
                    />
                </div>
            </ContainerPrimary>

            <ContainerPrimary>
                <Divider
                    className="my-8 bg-grayscale-300"
                    size="1px"
                    direction="horizontal"
                />
                <MarketingOptions />
                <Divider
                    className="my-12 bg-grayscale-300"
                    size="1px"
                    direction="horizontal"
                />
                <div className="grid w-full grid-cols-12 gap-2">
                    <AboutProduct
                        className="col-span-8 xl:col-span-9"
                        productSSR={productSSR}
                    />
                    <AddToBasketCard
                        productSSR={productSSR}
                        className="sticky top-24 col-span-4 h-fit xl:col-span-3"
                    />
                </div>

                <Divider
                    className="my-12 bg-grayscale-300"
                    size="1px"
                    direction="horizontal"
                />
                <Sellers />
            </ContainerPrimary>

            <RelatedProduct
                categorySlug={product?.category?.slug}
                productId={product?.id}
            />

            <Suspense>
                <ContainerPrimary className="grid w-full grid-cols-12 gap-6">
                    <ProductReviews
                        className="col-span-8 xl:col-span-9"
                        productInstanceSlug={suggestedInstance?.slug ?? ''}
                    />
                    <AddToBasketCard
                        productSSR={productSSR}
                        className="sticky top-0 col-span-4 h-fit xl:col-span-3"
                    />
                </ContainerPrimary>
            </Suspense>

            <div className="py-10" />
        </div>
    )
}
