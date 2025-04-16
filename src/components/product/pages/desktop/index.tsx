
import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import AboutProduct from '@/components/product/aboutProduct'
import InformationProduct from '@/components/product/info'
import Sellers from '@/components/product/sellers'
import SliderProduct from '@/components/sliders/product'
import { Suspense } from 'react'
import RelatedProduct from '../../relatedProduct'
import { ProductResult } from '../../type'
import ProductReviews from '../productReviews'

type Props = {
    product?: ProductResult
}

export default function ProductPage({ product }: Props) {
    return (
        <>
            <ContainerPrimary className="mt-10 flex flex-col items-start gap-5 lg:flex-row">
                <ContainerProduct>
                    <SliderProduct product={product?.product} />
                    <AboutProduct
                        product={product?.product}
                        suggestedInstance={product?.suggestedInstance}
                    />
                    <Sellers instances={product?.instances} />

                    {/* {false && <FeatureCompareProducts />} */}
                </ContainerProduct>
                <InformationProduct
                    attributes={product?.attributes}
                    product={product?.product}
                    suggestedInstance={product?.suggestedInstance}
                />
            </ContainerPrimary>

            <RelatedProduct categorySlug={product?.product?.category?.slug} />

            <Suspense>
                <ProductReviews
                    productId={product?.suggestedInstance?.slug ?? ''}
                    instanceId={product?.suggestedInstance?.id ?? ''}
                />
            </Suspense>

            <div className="py-10" />
        </>
    )
}
