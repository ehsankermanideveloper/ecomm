const defaultLocale = process.env.NEXT_PUBLIC_DEFAULT_LOCALE

import BannersBottom from '@/components/banners/bottom'
import BannersMiddle from '@/components/banners/middle'
import BannersTop from '@/components/banners/top'
import CarouselCategories from '@/components/carousels/categories'
import CarouselProducts from '@/components/carousels/products'
import SliderLanding from '@/components/sliders/landing'
import { Response } from '@/queries/types'
import { WidgetsResultType } from '@/queries/widgets/getWidgetsData'
import dynamic from 'next/dynamic'
// import CarouselSomeProducts from '@/components/carousels/some-products'
// import CarouselTrendingProducts from '@/components/carousels/trending-products'

const baseUrl = process.env.NEXT_PUBLIC_API_URL

const getData = async (locale: string): Promise<Response<WidgetsResultType>> =>
    await fetch(`${baseUrl}/market/widgets`, {
        headers: { 'Accept-Language': locale || defaultLocale || 'en' },
        next: { revalidate: 600 },
    }).then((r) => r?.json())

export default async function IndexPage({
    params: { locale = defaultLocale || 'en' },
}) {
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

    const Header = dynamic(() => import('@/components/headers/header'))

   

    return (
        <>
            <Header mobile mobileMenu />
            <SliderLanding />
            <BannersTop />
            <CarouselCategories />

            {mostPopularProductsWidget && (
                //@ts-ignore
                <CarouselProducts {...mostPopularProductsWidget} />
            )}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselTrendingProducts /> */}

            <BannersMiddle />
            {mostViewedProductsWidget && (
                <CarouselProducts
                    title={mostViewedProductsWidget?.title}
                    //@ts-ignore
                    data={mostViewedProductsWidget?.data}
                    className="mt-0"
                />
            )}

            {mostSoldProductsWidget && (
                <CarouselProducts
                    title={mostSoldProductsWidget?.title}
                    //@ts-ignore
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
