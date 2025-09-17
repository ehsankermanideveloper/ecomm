import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import AboutProduct from '@/components/product/aboutProduct'
import InformationProduct from '@/components/product/info'
import Sellers from '@/components/product/sellers'
import SliderProduct from '@/components/sliders/product'
import { Suspense } from 'react'
import RelatedProduct from '../../relatedProduct'

import Breadcrumb from '@/components/breadcrumb'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import ProductReviews from '../productReviews'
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
                <div className="flex flex-col items-start gap-5 lg:flex-row">
                    <ContainerProduct>
                        <SliderProduct
                            galleries={productSSR?.product?.galleries}
                        />
                        <AboutProduct productSSR={productSSR} />
                        <Sellers />

                        {/* {false && <FeatureCompareProducts />} */}
                    </ContainerProduct>
                    <InformationProduct productSSR={productSSR} />
                </div>
            </ContainerPrimary>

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
