import BannersBottom from '@/components/banners/bottom'
import BannersMiddle from '@/components/banners/middle'
import BannersTop from '@/components/banners/top'
import CarouselCategories from '@/components/carousels/categories'
import CarouselProducts from '@/components/carousels/products'
import Header from '@/components/headers/header'
import SliderLanding from '@/components/sliders/landing'
// import CarouselSomeProducts from '@/components/carousels/some-products'
// import CarouselTrendingProducts from '@/components/carousels/trending-products'
import getWidgetsData from '@/queries/widgets/getWidgetsData'
import { setRequestLocale } from 'next-intl/server'

export default async function IndexPage({ params: { locale } }) {
    setRequestLocale(locale)
    const widgetsData = await getWidgetsData()

    const {
        mostPopularProductsWidget,
        mostSoldProductsWidget,
        mostViewedProductsWidget,
    } = widgetsData

    return (
        <>
            <Header mobile mobileMenu />
            <SliderLanding />
            <BannersTop />
            <CarouselCategories />

            {mostPopularProductsWidget && (
                <CarouselProducts
                    title={mostPopularProductsWidget?.title}
                    data={mostPopularProductsWidget?.data}
                />
            )}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselTrendingProducts /> */}

            <BannersMiddle />
            {mostViewedProductsWidget && (
                <CarouselProducts
                    title={mostViewedProductsWidget?.title}
                    data={mostViewedProductsWidget?.data}
                    className="mt-0"
                />
            )}

            {mostSoldProductsWidget && (
                <CarouselProducts
                    title={mostSoldProductsWidget?.title}
                    data={mostSoldProductsWidget?.data}
                />
            )}

            <BannersBottom />
            {/* <CarouselCategoriesBottom /> */}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselSparingSaving /> */}

            <div className="py-5 lg:py-10" />
        </>
    )
}
