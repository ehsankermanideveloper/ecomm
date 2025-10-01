import BannersBottom from '@/components/banners/bottom'
import BannersMiddle from '@/components/banners/middle'
import BannersTop from '@/components/banners/top'
import CarouselCategories from '@/components/carousels/categories'
import CarouselProducts from '@/components/carousels/products'
import HeroCarousel from '@/components/homePageWidgets/HeroCarousel'

import SliderLanding from '@/components/sliders/landing'
import getWidgetsData from '@/queries/widgets/getWidgetsData'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
    return {
        title: 'خرید آنلاین در افغانستان | فروشگاه چهار سوق با پرداخت درب منزل',
        description:
            'فروشگاه اینترنتی چهار سوق، مرجع خرید آنلاین در افغانستان. انواع لوازم خانگی، پوشاک، مواد غذایی و الکترونیک با تحویل سریع و پرداخت در محل. ✅برای خرید کلیک کنید.',
    }
}

export default async function IndexPage({
    params: { locale },
}: {
    params: { locale: string }
}) {
    const {
        alwaysNeededInHome,
        featuredThisWeek,
        latestInChaharSough,
        productCategoryWidget,
    } = await getWidgetsData({ locale })

    return (
        <>
            <HeroCarousel
                slides={[
                    { img: 'widgets-carousel/1.webp' },
                    { img: 'widgets-carousel/2.webp' },
                    { img: 'widgets-carousel/3.webp' },
                ]}
            />
            <SliderLanding />
            <BannersTop />
            {productCategoryWidget && (
                <CarouselCategories data={productCategoryWidget} />
            )}

            {latestInChaharSough && (
                <CarouselProducts {...latestInChaharSough} />
            )}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselTrendingProducts /> */}

            <BannersMiddle />
            {featuredThisWeek && (
                <CarouselProducts {...featuredThisWeek} className="mt-6" />
            )}

            {alwaysNeededInHome && <CarouselProducts {...alwaysNeededInHome} />}

            <BannersBottom />
            {/* <CarouselCategoriesBottom /> */}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselSparingSaving /> */}

            <div className="py-5 lg:py-10" />
        </>
    )
}
