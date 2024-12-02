import BannersBottom from '@/components/banners/bottom'
import BannersMiddle from '@/components/banners/middle'
import BannersTop from '@/components/banners/top'
import CarouselCategories from '@/components/carousels/categories'
import CarouselProducts from '@/components/carousels/products'
import Header from '@/components/headers/header'
import SliderLanding from '@/components/sliders/landing'
// import CarouselSomeProducts from '@/components/carousels/some-products'
// import CarouselTrendingProducts from '@/components/carousels/trending-products'

const baseUrl = process.env.NEXT_PUBLIC_API_URL

const getData = async (locale: string) =>
    await fetch(`${baseUrl}/market/widgets`, {
        headers: { 'Accept-Language': locale || 'en' },
        next: { revalidate: 600 },
    }).then((r) => r.json())

export default async function IndexPage({ params: { locale } }) {
    const data = await getData(locale)

    const widgets = data?.result || []

    const mostSoldProductsWidget = widgets.find(
        (widget) => widget.typeName === 'most_sold_products'
    )

    const mostPopularProductsWidget = widgets.find(
        (widget) => widget.typeName === 'most_popular_products'
    )

    const mostViewedProductsWidget = widgets.find(
        (widget) => widget.typeName === 'most_viewed_products'
    )

    // const productCategoryWidget = widgets.find(
    //     (widget) => widget.typeName === 'product_categories'
    // )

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
