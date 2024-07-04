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

export default function Product(props) {
    const { params } = props
    const locale = getLocale()

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    return (
        <>
            <WidthPrimary className="pt-10 text-center">
                <Breadcrumb data={breadcrumbData} />
            </WidthPrimary>
            {/* information */}
            <WidthPrimary className="mt-10 flex gap-5">
                <WidthProduct>
                    <SliderProduct />

                    <AboutProduct />

                    <Sellers />
                </WidthProduct>
                <div className="sticky top-0 flex-1 border"></div>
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

                <div className="flex-1 border"></div>
            </WidthPrimary>

            <WidthPrimary>
                <CarouselSimilarProducts />
                <CarouselSimilarProducts />
                <div className="py-10" />
            </WidthPrimary>
        </>
    )
}
