import React from 'react'
import Header from '@/components/headers/header'
import SliderLanding from '@/components/sliders/landing'
import BannersTop from '@/components/banners/top'
import BannersMiddle from '@/components/banners/middle'
import BannersBottom from '@/components/banners/bottom'
import CarouselCategories from '@/components/carousels/categories'
import CarouselCategoriesBottom from '@/components/carousels/categories-bottom'
import CarouselProducts from '@/components/carousels/products'
// import CarouselSomeProducts from '@/components/carousels/some-products'
// import CarouselTrendingProducts from '@/components/carousels/trending-products'
import api from '@/lib/api'

export default async function IndexPage() {
    try {
        const widgetsResponse = await api('/market/widgets')
        const widgets = widgetsResponse?.result || []

        const mostSoldProductsWidget = widgets.find(
            (widget) => widget.typeName === 'most_sold_products'
        )

        const mostPopularProductsWidget = widgets.find(
            (widget) => widget.typeName === 'most_popular_products'
        )

        const mostViewedProductsWidget = widgets.find(
            (widget) => widget.typeName === 'most_popular_products'
        )

        return (
            <>
                <Header mobile mobileMenu />
                <SliderLanding />
                <BannersTop />
                <CarouselCategories />

                {mostPopularProductsWidget && (
                    <CarouselProducts
                        title={mostPopularProductsWidget.title}
                        data={mostPopularProductsWidget.data}
                    />
                )}

                {/* <CarouselSomeProducts /> */}
                {/* <CarouselTrendingProducts /> */}

                <BannersMiddle />
                {mostViewedProductsWidget && (
                    <CarouselProducts
                        title={mostViewedProductsWidget.title}
                        data={mostViewedProductsWidget.data}
                    />
                )}

                {mostSoldProductsWidget && (
                    <CarouselProducts
                        title={mostSoldProductsWidget.title}
                        data={mostSoldProductsWidget.data}
                    />
                )}

                <BannersBottom />
                <CarouselCategoriesBottom />

                {/* <CarouselSomeProducts /> */}
                {/* <CarouselSparingSaving /> */}

                <div className="py-20 lg:py-10" />
            </>
        )
    } catch (error) {
        console.error('Error receiving widgets:', error)
        return (
            <div className="flex h-screen items-center justify-center">
                <p className="text-red-500">
                    Error loading page. Search again.
                </p>
            </div>
        )
    }
}
