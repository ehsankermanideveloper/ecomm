import BannersBottom from '@/components/banners/bottom'
import BannersMiddle from '@/components/banners/middle'
import BannersTop from '@/components/banners/top'
import CarouselCategories from '@/components/carousels/categories'
import CarouselProducts from '@/components/carousels/products'
import FaqSection from '@/components/homePageWidgets/FaqSection'
import HeroCarousel from '@/components/homePageWidgets/HeroCarousel'
import SpacialDiscounts from '@/components/homePageWidgets/SpacialDiscounts'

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
            className='mt-5'
                slidesMobile={[
                    { img: 'widgets-carousel/m1.webp' },
                    { img: 'widgets-carousel/m2.webp' },
                    { img: 'widgets-carousel/m3.webp' },
                    { img: 'widgets-carousel/m4.webp' },
                    { img: 'widgets-carousel/m5.webp' }
                ]}
                slides={[
                    { img: 'widgets-carousel/1.webp' },
                    { img: 'widgets-carousel/2.webp' },
                    { img: 'widgets-carousel/3.webp' },
                ]}
            />
            <FaqSection
                className="my-10"
                slides={[
                    { img: 'widgets-FAQ/1.svg' },
                    { img: 'widgets-FAQ/2.svg' },
                    { img: 'widgets-FAQ/3.svg' },
                    { img: 'widgets-FAQ/4.svg' },
                    { img: 'widgets-FAQ/5.svg' },
                ]}
            />
            {productCategoryWidget && (
                <CarouselCategories data={productCategoryWidget} />
            )}

            <SpacialDiscounts data={latestInChaharSough?.data??[]}/>
            <SliderLanding />
            <BannersTop />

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
