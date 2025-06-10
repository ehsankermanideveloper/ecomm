import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import AboutProduct from '@/components/product/aboutProduct'
import InformationProduct from '@/components/product/info'
import Sellers from '@/components/product/sellers'
import SliderProduct from '@/components/sliders/product'
import { Suspense } from 'react'
import RelatedProduct from '../../relatedProduct'

import ProductReviews from '../productReviews'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import Breadcrumb from '@/components/breadcrumb'

type Props = {
    product?: GetProductBySlugResult
}

export default function ProductPageDesktop({ product }: Props) {
    const breadcrumbData = [
        {
            title: product?.product?.category?.name ?? 'Category Name',
            url: `/search/${product?.product?.category?.slug}`,
        },
    ]
    return (
        <>
            <ContainerPrimary className="mt-10 flex flex-col justify-start gap-5">
                <Breadcrumb data={breadcrumbData} />
                <div className="flex flex-col items-start gap-5 lg:flex-row">
                    <ContainerProduct>
                        <SliderProduct />
                        <AboutProduct />
                        <Sellers />

                        {/* {false && <FeatureCompareProducts />} */}
                    </ContainerProduct>
                    <InformationProduct />
                </div>
            </ContainerPrimary>

            <RelatedProduct
                categorySlug={product?.product?.category?.slug}
                productId={product?.product.id}
            />

            <Suspense>
                <ProductReviews
                    productInstanceSlug={
                        product?.suggestedProductInstances?.[0].slug ?? ''
                    }
                />
            </Suspense>

            <div className="py-10" />
        </>
    )
}
