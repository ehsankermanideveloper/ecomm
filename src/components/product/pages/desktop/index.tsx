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
        <>
            <ContainerPrimary className="mt-10 flex flex-col justify-start gap-5">
                <Breadcrumb data={breadcrumbData} />
                <div className="grid grid-cols-12">
                    <SliderProduct
                        className="col-span-4"
                        galleries={productSSR?.product?.galleries}
                    />
                    <InformationProduct
                        className="col-span-5"
                        productSSR={productSSR}
                    />

                    <AddToBasketCard className="col-span-3 h-fit" productSSR={productSSR} />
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
                <div className="grid w-full grid-cols-12 gap-6">
                    <AboutProduct
                        className="col-span-9"
                        productSSR={productSSR}
                    />
                    <AddToBasketCard productSSR={productSSR} className="col-span-3 h-fit" />
                </div>

                <Divider
                    className="my-12 bg-grayscale-300"
                    size="1px"
                    direction="horizontal"
                />
                <Sellers />
            </ContainerPrimary>
            {/* <div className="flex flex-col items-start gap-5 lg:flex-row">
                    <ContainerProduct>
                        <AboutProduct productSSR={productSSR} />
                        <Sellers />

                    </ContainerProduct>
                    <InformationProduct productSSR={productSSR} />
                </div> */}

            <RelatedProduct
                categorySlug={product?.category?.slug}
                productId={product?.id}
            />

            <Suspense>
                <ProductReviews
                    productInstanceSlug={suggestedInstance?.slug ?? ''}
                />
            </Suspense>

            <div className="py-10" />
        </>
    )
}
