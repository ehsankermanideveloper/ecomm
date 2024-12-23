'use client'
import CompareReviews from '@/components/compares/reviews'
import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import AboutProduct from '@/components/product/aboutProduct'
import AllReviews from '@/components/product/allReviews'
import CustomerRatings from '@/components/product/customerRatings'
import FeatureCompareProducts from '@/components/product/features/compareProducts'
import InformationProduct from '@/components/product/info'
import FeatureInfoIsNotProduct from '@/components/product/info/isNotProduct'
import FeatureInfoIsProduct from '@/components/product/info/isProduct'
import ReviewCount from '@/components/product/reviewCount'
import Sellers from '@/components/product/sellers'
import SliderProduct from '@/components/sliders/product'
import useReviewRating from '@/hooks/useReviewRating'
import { Link } from '@/navigation'
import useProductData from '@/queries/product/useProductData'
import useProductRelated from '@/queries/product/useProductRelated'
import useReviews from '@/queries/reviews/useReviews'
import { Profile2User, ShieldTick } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import CarouselProductCustomerImages from '../../../carousels/product-customer-images'
import CarouselProducts from '../../../carousels/products'
import CarouselTrendingProducts from '../../../carousels/trending-products'
import FeatureColors from '../../features/colors'

type Props = {}

export default function ProductPage({}: Props) {
    const t = useTranslations()
    const translateProduct = useTranslations('productPage')
    const { slug } = useParams()
    const { product, attributes, suggestedInstance } = useProductData()
    const { data: reviewsData } = useReviews(slug[1])
    const ratings = useReviewRating()
    const total = ratings?.result?.total
    const avg = ratings?.result?.avg?.toFixed(1)
    const title = suggestedInstance?.title
    const name = suggestedInstance?.store.name

    const productInstanceId = suggestedInstance?.id

    const colors = attributes?.filter(
        (v) => v.field.fieldName === 'color-options'
    )[0]
    const [relatedProduct, setRelatedProduct] = useState()

    const { data } = useProductRelated(product?.category?.slug)

    useEffect(() => {
        if (data?.result?.length) {
            setRelatedProduct(data?.result)
        }
    }, [data])

    return (
        <>
            {/* information */}
            <ContainerPrimary className="mt-10 flex flex-col items-start gap-5 lg:flex-row">
                <ContainerProduct>
                    <SliderProduct />
                    <AboutProduct />
                    <Sellers />

                    {false && <FeatureCompareProducts />}
                </ContainerProduct>
                <InformationProduct />
            </ContainerPrimary>

            {/* suggestion */}
            <ContainerPrimary>
                <CarouselProducts
                    title={translateProduct('products-related')}
                    data={relatedProduct ? relatedProduct : []}
                />

                {false && <CarouselTrendingProducts />}
            </ContainerPrimary>

            {/* reviews */}
            <ContainerPrimary className="mt-20 flex gap-5">
                <ContainerProduct className="mt-10">
                    <CustomerRatings productInstanceId={productInstanceId} />

                    {reviewsData?.result?.length &&
                        reviewsData?.result?.length > 0 && (
                            <>
                                <hr className="mt-10 hidden border-t-2 lg:block" />

                                <div className="flex flex-col gap-10">
                                    {false && <CarouselProductCustomerImages />}

                                    {false && <CompareReviews />}

                                    <AllReviews />
                                </div>
                            </>
                        )}
                </ContainerProduct>

                <div className="relative hidden flex-1 px-5 lg:block">
                    <div className="overflow-hidden rounded-xl bg-primary-50 py-3">
                        <div className="relative flex flex-col gap-5 border-b-4 border-white p-4">
                            <ReviewCount rate={Number(avg)} number={total} />

                            <div className="flex flex-col gap-2">
                                <p className="text-lg font-normal text-black underline underline-offset-4">
                                    {name}
                                </p>

                                <h1 className="w-[26.875rem] text-2xl font-bold text-black">
                                    {title}
                                </h1>
                            </div>

                            {true ? (
                                <FeatureInfoIsProduct />
                            ) : (
                                <FeatureInfoIsNotProduct />
                            )}
                        </div>

                        <FeatureColors {...colors} />

                        <div className="mt-5 flex items-center gap-2 px-4 text-lg text-black">
                            <Profile2User size="1.5rem" />
                            <span>{translateProduct('shipping-message')}</span>
                        </div>

                        <div className="my-3 flex items-center gap-2 px-4 text-lg font-bold text-black">
                            <ShieldTick size="1.5rem" />
                            <span>{translateProduct('90-day')}</span>
                            <Link
                                // @ts-expect-error
                                href={`#`}
                                className="ms-4 font-normal underline underline-offset-2"
                            >
                                {t('details')}
                            </Link>
                        </div>
                    </div>
                </div>
            </ContainerPrimary>

            <ContainerPrimary className="">
                {/* <CarouselProducts title="Similar items you might like" /> */}
                {/* <CarouselProducts title="Recently viewed items" /> */}

                <div className="py-10" />
            </ContainerPrimary>

            {/* <Modal
                modalName="customer-images"
                closeBack
                component={<ModalCustomerImages />}
                className="max-w-2xl"
            /> */}
        </>
    )
}
