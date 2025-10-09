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
import AddToBasketCard from '../desktop/components/AddToBasketCard'
import Divider from '@/components/divider'
import MarketingOptions from '../desktop/components/MarketingOptions'
import HeaderMobileMinimal from '@/components/headers/HeaderMobileMinimal/HeaderMobileMinimal'

type ProductPageMobileProps = {
    productSSR?: GetProductBySlugResult
}

export default function ProductPageMobile({
    productSSR,
}: ProductPageMobileProps) {
    const translateProduct = useTranslations()
    const { suggestedInstance, product, attributes } = useProductData()

    const breadcrumbData = [
        {
            title: product?.category?.name ?? 'Category Name',
            url: `/search/${product?.category?.slug}`,
        },
    ]

    return (
        <>
            

            <ContainerPrimary className="my-5">
                <Breadcrumb data={breadcrumbData} />
            </ContainerPrimary>
            <ContainerPrimary className="mt-20">
                <SliderProductMobile />
            </ContainerPrimary>
            <ContainerPrimary className='flex flex-col justify-start gap-4'>
                <InformationProduct
                    className="w-full p-0"
                    productSSR={productSSR}
                />

                <AddToBasketCard
                    className=" h-fit w-full"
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
                <Sellers />
            </ContainerPrimary>

            {/* <ContainerPrimary className="bg-white">
                <div className="my-3 flex items-start gap-2 font-bold text-black">
                    <ShieldTick size="1.5rem" />

                    <span>
                        {translateProduct('authenticity-and-health-guarantee')}
                    </span>
                </div>
            </ContainerPrimary> */}

            {/* <hr className="border-t-8" /> */}
            <ContainerPrimary className="pb-10">
                <Sellers />
            </ContainerPrimary>
            {/* <hr className="border-t-8" /> */}

            {/* banner */}
            {/* <ContainerPrimary className="py-4">
                <div className="flex items-center gap-2 rounded-lg bg-[#F02D3A] p-4 text-white">
                    <Image
                        width={200}
                        priority={false}
                        height={200}
                        src="/images/icons/logo-1.svg"
                        alt=""
                    />

                    <p className="text-xs font-black">
                        About Chaharsough + and All the benefits
                    </p>

                    <Link
                        // @ts-expect-error
                        href={''}
                        className="ms-auto"
                    >
                        <ArrowRight2 size="1.125rem" />
                    </Link>
                </div>
            </ContainerPrimary> */}

            {/* <hr className="border-t-8" />

            <ContainerPrimary className="p-5">
                <div className="rounded-2xl p-5 shadow-xl">
                    <AboutProduct />
                </div>
            </ContainerPrimary>

            <hr className="border-t-8" /> */}

            {/* <ContainerPrimary className="py-5">
                <CustomerRatings
                    productInstanceId={product?.suggestedInstance?.id ?? ''}
                />
            </ContainerPrimary> */}

            <RelatedProduct categorySlug={product?.category?.slug} />

           
            <ProductReviews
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
                        // productInstanceId={suggestedInstance?.id}
                    />
                </div>
            </div>
        </>
    )
}
