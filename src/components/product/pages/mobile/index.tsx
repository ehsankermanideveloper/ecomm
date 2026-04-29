'use client'
import ButtonAddToCart from '@/components/buttons/addToCart'
import Price from '@/components/prices/price'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { ShieldTick } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { Fragment } from 'react'
import Breadcrumb from '../../../breadcrumb'
import ContainerPrimary from '../../../containers/primary'
import HeaderProductMobile from '../../../headers/product-mobile'
import SliderProductMobile from '../../../sliders/product-mobile'
import AboutProduct from '../../aboutProduct'
import FeatureColors from '../../features/colors'
import FeatureSelect from '../../features/select'
import RelatedProduct from '../../relatedProduct'
import Sellers from '../../sellers'
import ProductReviews from '../productReviews'
import InformationProduct from '../../info'
import AddToBasketCard from '../productPage/components/AddToBasketCard'
import Divider from '@/components/divider'
import MarketingOptions from '../productPage/components/MarketingOptions'
import HeaderMobileMinimal from '@/components/headers/HeaderMobileMinimal/HeaderMobileMinimal'

type ProductPageMobileProps = {
    productSSR: GetProductBySlugResult
}

export default function ProductPageMobile({
    productSSR,
}: ProductPageMobileProps) {
    const { suggestedInstance } = useProductData()
    const product = productSSR?.product

    return (
        <>
            <ContainerPrimary className="my-5">
                <Breadcrumb
                    className="scroll-0 overflow-x-auto whitespace-nowrap"
                    data={
                        product?.category?.hierarchyCategories?.map(
                            (category) => ({
                                title: category.name,
                                url: `/search/${category.slug}`,
                            })
                        ) ?? []
                    }
                />
            </ContainerPrimary>
            <ContainerPrimary className="mt-20">
                <SliderProductMobile productSSR={productSSR} />
            </ContainerPrimary>
            <ContainerPrimary className="flex flex-col justify-start gap-4">
                <InformationProduct
                    className="w-full p-0"
                    productSSR={productSSR}
                />

                <AddToBasketCard
                    className="h-fit w-full"
                    productSSR={productSSR}
                />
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
                <Sellers />
                <div className="grid w-full grid-cols-12 gap-6">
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
            </ContainerPrimary>

            <RelatedProduct
                categorySlug={product?.category?.slug}
                productId={productSSR?.product?.id}
            />

            <ProductReviews
                productSSR={productSSR}
                productInstanceSlug={suggestedInstance?.slug ?? ''}
            />

            <div className="mt-auto py-16">
                <div
                    className="fixed bottom-0 end-0 start-0 z-30 flex flex-col items-start justify-between gap-1 bg-white p-4"
                    style={{ boxShadow: '0px -4px 4px 0px #D0D0D036' }}
                >
                    <Price
                        formattedPrice={suggestedInstance?.formattedPrice}
                        className="w-full flex-wrap"
                    />

                    <ButtonAddToCart

                        className="h-10 w-48"
                         productInstanceId={suggestedInstance?.id}
                         showOutOfStuckText={!(suggestedInstance?.amount===0)}
                    />
                </div>
            </div>
        </>
    )
}
