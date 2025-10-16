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
        <div className="max-w-[90rem] mx-auto px-4 pb-32">
            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 space-y-10 lg:col-span-9">
                    <ContainerPrimary className="mt-10 flex flex-col gap-5 p-0">
                        <Breadcrumb data={breadcrumbData} />

                        <div className="grid grid-cols-12 gap-6">
                            <SliderProduct
                                className="col-span-12 md:col-span-5"
                                galleries={productSSR?.product?.galleries}
                            />
                            <InformationProduct
                                className="col-span-12 md:col-span-7 lg:col-span-7"
                                productSSR={productSSR}
                            />
                        </div>
                    </ContainerPrimary>

                    <ContainerPrimary className="w-[130%] p-0">
                        <Divider
                            className="my-8 bg-grayscale-300"
                            size="1px"
                            direction="horizontal"
                        />
                        <MarketingOptions className="" />
                        <Divider
                            className="my-12 bg-grayscale-300"
                            size="1px"
                            direction="horizontal"
                        />
                    </ContainerPrimary>
                    <div className="grid grid-cols-12 gap-6">
                        <AboutProduct
                            className="col-span-12"
                            productSSR={productSSR}
                        />
                    </div>

                    <Divider
                        className="my-12 bg-grayscale-300"
                        size="1px"
                        direction="horizontal"
                    />
                    <Sellers />

                    <ContainerPrimary className="w-[135%] p-0">
                        <RelatedProduct
                            categorySlug={product?.category?.slug}
                            productId={product?.id}
                        />
                    </ContainerPrimary>

                    <Suspense>
                        <ContainerPrimary className='p-0'>
                            <ProductReviews
                                className=""
                                productInstanceSlug={
                                    suggestedInstance?.slug ?? ''
                                }
                            />
                        </ContainerPrimary>
                    </Suspense>

                    
                </div>

                <aside className="hidden lg:col-span-3 lg:block">
                    <div className="sticky top-28 mt-10 z-10">
                        <AddToBasketCard
                            productSSR={productSSR}
                            className="h-fit bg-white"
                        />
                    </div>
                </aside>
            </div>
        </div>
    )
}
