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

export default function ProductPageMobile() {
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
            <HeaderProductMobile className="fixed left-0 right-0 top-0 z-50 bg-white" />

            <ContainerPrimary className="mt-20">
                <SliderProductMobile />
            </ContainerPrimary>

            <ContainerPrimary className="my-5">
                <Breadcrumb data={breadcrumbData} />
            </ContainerPrimary>

            <ContainerPrimary className="pb-5">
                {/* <div className="flex hidden items-center justify-between">
                    <p className="text-lg underline underline-offset-8">
                        {instance?.store.name}
                    </p>

                    <ReviewCount
                        instanceSlug={product?.suggestedInstance?.slug ?? ''}
                    />
                </div> */}

                <h1 className="mt-3 text-xl font-bold text-black">
                    {product?.name ?? ''}
                </h1>
                <span className="mt-10 text-sm">
                    {suggestedInstance?.title ?? ''}
                </span>

                <p className="font-normal">{translateProduct('purchased')}</p>

                {!product?.isSimpleProduct && (
                    <div>
                        {attributes?.map((item, index) => {
                            return (
                                <Fragment key={index}>
                                    {item?.field.type === 'select' && (
                                        <FeatureSelect
                                            {...item}
                                            index={index}
                                        />
                                    )}

                                    {item?.field.type === 'color' && (
                                        <FeatureColors
                                            {...item}
                                            index={index}
                                        />
                                    )}
                                </Fragment>
                            )
                        })}
                    </div>
                )}
            </ContainerPrimary>

            {/* <hr className="border-t-8" />
            <ContainerPrimary className="px-4 py-5 opacity-30">
                <FeatureProtection />
            </ContainerPrimary> */}
            <hr className="border-t-8" />

            {/* members shiping */}
            <ContainerPrimary className="bg-white">
                {/* <div className="mt-5 flex items-start gap-2 text-black">
                    <Profile2User size="1.5rem" />

                    <span>{translateProduct('shipping-message')}</span>
                </div> */}

                <div className="my-3 flex items-start gap-2 font-bold text-black">
                    <ShieldTick size="1.5rem" />

                    <span>
                        {translateProduct('authenticity-and-health-guarantee')}
                    </span>
                </div>
            </ContainerPrimary>

            <hr className="border-t-8" />
            <ContainerPrimary className="pb-10">
                <Sellers />
            </ContainerPrimary>
            <hr className="border-t-8" />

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

            <hr className="border-t-8" />

            <ContainerPrimary className="p-5">
                <div className="rounded-2xl p-5 shadow-xl">
                    <AboutProduct />
                </div>
            </ContainerPrimary>

            <hr className="border-t-8" />

            {/* <ContainerPrimary className="py-5">
                <CustomerRatings
                    productInstanceId={product?.suggestedInstance?.id ?? ''}
                />
            </ContainerPrimary> */}

            <RelatedProduct categorySlug={product?.category?.slug} />

            <hr className="border-t-8" />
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
