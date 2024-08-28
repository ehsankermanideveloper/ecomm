import BannersBottom from '@/components/banners/bottom'
import BannersMiddle from '@/components/banners/middle'
import BannersTop from '@/components/banners/top'
import CarouselCategories from '@/components/carousels/categories'
import CarouselCategoriesBottom from '@/components/carousels/categories-bottom'
import CarouselSkinCareProducts from '@/components/carousels/skincare-products'
import CarouselSomeProducts from '@/components/carousels/some-products'
import CarouselSparingSaving from '@/components/carousels/sparing-saving'
import CarouselTrendingProducts from '@/components/carousels/trending-products'
import Header from '@/components/headers/header'
import SliderLanding from '@/components/sliders/landing'
import { unstable_setRequestLocale } from 'next-intl/server'

type Props = {
    params: { locale: string }
}

export default function IndexPage({ params: { locale } }: Props) {
    // Enable static rendering
    unstable_setRequestLocale(locale)

    return (
        <>
            <Header mobile mobileMenu />
            <SliderLanding />
            <BannersTop />
            <CarouselCategories />
            <CarouselSparingSaving />
            <CarouselSomeProducts />
            <CarouselTrendingProducts />
            <BannersMiddle />
            <CarouselSkinCareProducts />
            <BannersBottom />
            <CarouselCategoriesBottom />
            <CarouselSomeProducts />
            {/* <CarouselSparingSaving /> */}
            <div className="py-20 lg:py-10" />
        </>
    )
}
