import React from 'react'
import { getLocale } from 'next-intl/server'
import WidthPrimary from '@/components/width__primary'
import WidthProduct from '@/components/width__product'
import SliderProduct from '@/components/slider__product'
import Sellers from '@/components/product/sellers'
import CarouselSimilarProducts from '@/components/carousel__similar-products'
import CarouselTrendingProducts from '@/components/carousel__trending-products'
import CustomerRatings from '@/components/product/customerRatings'
import CarouselProductCustomerImages from '@/components/carousel__product-customer-images'
import CompareReviews from '@/components/compare__reviews'
import AllReviews from '@/components/product/allReviews'
import Breadcrumb from '@/components/breadcrumb'
import AboutProduct from '@/components/product/aboutProduct'
import InformationsProduct from '@/components/product/informationsProduct'
import FeatureInfo from '@/components/product/featureInfo'
import FeatureColors from '@/components/product/featureColors'
import { Profile2User, ShieldTick } from 'iconsax-react'
import Link from 'next/link'
import ReviewCount from '@/components/product/reviewCount'
import FeatureInfoIsProduct from '@/components/product/featureInfo-isProduct'
import FeatureInfoIsNotProduct from '@/components/product/featureInfo-isNotProduct'

const dataColors = {
    title: 'Clothing Size Group',

    data: [
        { name: 'green', image: '', color: 'green', status: true },
        { name: 'red', image: '', color: 'red', status: false },
        { name: 'blue', image: '', color: 'blue', status: true },
    ],
}

export default function Product(props) {
    const { params } = props
    const locale = getLocale()

    return (
        <>
            {/* information */}
            <WidthPrimary className="mt-10 flex gap-5">
                <WidthProduct>
                    <SliderProduct />

                    <AboutProduct />

                    <Sellers />
                </WidthProduct>
                <div className="relative flex-1">
                    <InformationsProduct />
                </div>
            </WidthPrimary>

            {/* suggestion */}
            <WidthPrimary>
                <CarouselSimilarProducts />
                <CarouselTrendingProducts />
            </WidthPrimary>

            {/* reviews */}
            <WidthPrimary className="mt-10 flex gap-5">
                <WidthProduct>
                    <CustomerRatings />
                    <hr className="mt-10 border-t-2" />

                    <div className="mt-10">
                        <CarouselProductCustomerImages />

                        <CompareReviews />

                        <AllReviews />
                    </div>
                </WidthProduct>

                <div className="relative flex-1 px-5">
                    <div className="overflow-hidden rounded-xl bg-[#F0F7FE] py-3">
                        <div className="relative flex flex-col gap-5 border-b-4 border-white p-4">
                            <ReviewCount rate={4.9} number={109} />

                            <div className="flex flex-col gap-2">
                                <Link
                                    href={'#'}
                                    className="text-lg font-normal text-black underline underline-offset-4"
                                >
                                    Jessica Simpson
                                </Link>

                                <h1 className="w-[26.875rem] text-2xl font-bold text-black">
                                    Jessica Simpson Women's and Women's Plus
                                    Open Back Maxi Cami Dress
                                </h1>
                            </div>

                            {true ? (
                                <FeatureInfoIsProduct />
                            ) : (
                                <FeatureInfoIsNotProduct />
                            )}
                        </div>

                        <FeatureColors {...dataColors} />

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
            </WidthPrimary>

            <WidthPrimary>
                <CarouselSimilarProducts />
                <CarouselSimilarProducts />
                <div className="py-10" />
            </WidthPrimary>
        </>
    )
}
