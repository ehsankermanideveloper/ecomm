'use client'
import CarouselProductCustomerImages from '@/components/carousel__product-customer-images'
import CarouselSimilarProducts from '@/components/carousel__similar-products'
import CarouselTrendingProducts from '@/components/carousel__trending-products'
import CompareReviews from '@/components/compare__reviews'
import ContainerPrimary from '@/components/container__primary'
import ContainerProduct from '@/components/container__product'
import Modal from '@/components/modal'
import ModalAddToCart from '@/components/modal__addTocart'
import ModalCustomerImages from '@/components/modal__customer-images'
import AboutProduct from '@/components/product/aboutProduct'
import AllReviews from '@/components/product/allReviews'
import CustomerRatings from '@/components/product/customerRatings'
import FeatureColors from '@/components/product/featureColors'
import FeatureCompareProducts from '@/components/product/featureCompareProducts'
import FeatureInfoIsNotProduct from '@/components/product/featureInfo-isNotProduct'
import FeatureInfoIsProduct from '@/components/product/featureInfo-isProduct'
import InformationProduct from '@/components/product/informationProduct'
import ReviewCount from '@/components/product/reviewCount'
import Sellers from '@/components/product/sellers'
import SliderProduct from '@/components/slider__product'
import useProductData from '@/hooks/useProductData'
import { Link } from '@/navigation'
import { Profile2User, ShieldTick } from 'iconsax-react'
import { default as sellers } from '../product/sellers/data'
import useReviewRating from '@/hooks/useReviewRating'

type Props = {
    id?: string
    slug?: string
}

export default function ProductPage({}: Props) {
    const { product, seller, attributes, suggestedInstance } = useProductData()
    const ratings = useReviewRating()
    const total = ratings?.result.total
    const avg = ratings?.result.avg?.toFixed(1)
    const title = seller?.title ?? suggestedInstance?.title
    const name = seller?.store?.name ?? suggestedInstance?.store.name

    const galleries = product?.galleries
    const productInstanceId = seller?.id

    const colors = attributes?.filter(
        (v) => v.field.fieldName === 'color-options'
    )[0]

    return (
        <>
            {/* information */}
            <ContainerPrimary className="mt-10 flex flex-col gap-5 lg:flex-row">
                <ContainerProduct>
                    <SliderProduct />

                    <AboutProduct />

                    <Sellers sellers={sellers} />

                    <FeatureCompareProducts />
                </ContainerProduct>

                <InformationProduct />
            </ContainerPrimary>

            {/* suggestion */}
            <ContainerPrimary>
                <CarouselSimilarProducts />

                <CarouselTrendingProducts />
            </ContainerPrimary>

            {/* reviews */}
            <ContainerPrimary className="mt-10 flex gap-5">
                <ContainerProduct>
                    <CustomerRatings productInstanceId={productInstanceId} />

                    <hr className="mt-10 hidden border-t-2 lg:block" />

                    <div className="flex flex-col gap-10">
                        <CarouselProductCustomerImages />

                        <CompareReviews />

                        <AllReviews />
                    </div>
                </ContainerProduct>

                <div className="relative hidden flex-1 px-5 lg:block">
                    <div className="overflow-hidden rounded-xl bg-[#F0F7FE] py-3">
                        <div className="relative flex flex-col gap-5 border-b-4 border-white p-4">
                            <ReviewCount rate={Number(avg)} number={total} />

                            <div className="flex flex-col gap-2">
                                <Link
                                    href={'#'}
                                    className="text-lg font-normal text-black underline underline-offset-4"
                                >
                                    {name}
                                </Link>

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
                            <Profile2User size="24" />
                            <span>
                                Members with Plus status get free online
                                Shipping.
                            </span>
                        </div>

                        <div className="my-3 flex items-center gap-2 px-4 text-lg font-bold text-black">
                            <ShieldTick size="24" />
                            <span>Free 90-Day Returns</span>
                            <Link
                                href={`#`}
                                className="ms-4 font-normal underline underline-offset-2"
                            >
                                Details
                            </Link>
                        </div>
                    </div>
                </div>
            </ContainerPrimary>

            <ContainerPrimary>
                <CarouselSimilarProducts />
                <CarouselSimilarProducts />
                <div className="py-10" />
            </ContainerPrimary>

            {/* modals */}
            <Modal modalName="addToCart" component={<ModalAddToCart />} />
            <Modal
                modalName="customer-images"
                closeBack
                component={<ModalCustomerImages />}
                className="max-w-2xl"
            />
        </>
    )
}
