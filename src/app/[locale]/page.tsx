import BannersBottom from '@/components/banners/bottom'
import BannersMiddle from '@/components/banners/middle'
import BannersTop from '@/components/banners/top'
import CarouselCategories from '@/components/carousels/categories'
import CarouselCategoriesBottom from '@/components/carousels/categories-bottom'
import CarouselProducts from '@/components/carousels/products'
import CarouselSomeProducts from '@/components/carousels/some-products'
import CarouselTrendingProducts from '@/components/carousels/trending-products'
import Header from '@/components/headers/header'
import SliderLanding from '@/components/sliders/landing'
import api from '@/lib/api'

const baseUrl = process.env.NEXT_PUBLIC_API_URL

export default async function IndexPage() {
    const widgets = await api('/market/widgets')

    return (
        <>
            <Header mobile mobileMenu />
            <SliderLanding />
            <BannersTop />
            <CarouselCategories />
            <CarouselProducts
                title={widgets?.result[3]?.title}
                data={widgets?.result[3]?.data}
            />
            <CarouselSomeProducts />
            <CarouselTrendingProducts />
            <BannersMiddle />
            <CarouselProducts
                title={widgets?.result[4]?.title}
                data={widgets?.result[4]?.data}
            />
            <BannersBottom />
            <CarouselCategoriesBottom />
            <CarouselSomeProducts />
            {/* <CarouselSparingSaving /> */}
            <div className="py-20 lg:py-10" />
        </>
    )
}
