import BannersBottom from '@/components/banners/bottom'
import CarouselCategories from '@/components/carousels/categories'
import CarouselProducts from '@/components/carousels/products'
import CategoriesPromotionalStaticBanner from '@/components/homePageWidgets/CategoriesPromotionalStaticBanner'
import FaqSection from '@/components/homePageWidgets/FaqSection'
import HeroCarousel from '@/components/homePageWidgets/HeroCarousel'
import ShopByBrand, { Brand } from '@/components/homePageWidgets/ShopByBrand'
import ShowProductsByGrid from '@/components/homePageWidgets/ShowProductsByGrid'
import ShowStaticBanner from '@/components/homePageWidgets/ShowStaticBanner'
import SpacialDiscounts from '@/components/homePageWidgets/SpacialDiscounts'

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
    const widgets = await getWidgetsData({ locale })

    const {
        alwaysNeededInHome,
        featuredThisWeek,
        latestInChaharSough,
        productCategoryWidget,
        hotProductTorToday,
        hotProductsOfTheWeek,
    } = widgets

    return (
        <>
            <HeroCarousel
                className="mt-5"
                slidesMobile={[
                    { img: 'widgets-carousel/m1.webp' },
                    { img: 'widgets-carousel/m2.webp' },
                    { img: 'widgets-carousel/m3.webp' },
                    { img: 'widgets-carousel/m4.webp' },
                    { img: 'widgets-carousel/m5.webp' },
                ]}
                slides={[
                    { img: 'widgets-carousel/1.webp' },
                    { img: 'widgets-carousel/2.webp' },
                    { img: 'widgets-carousel/3.webp' },
                    { img: 'widgets-carousel/4.webp' },
                    { img: 'widgets-carousel/5.webp' },
                    { img: 'widgets-carousel/6.webp' },
                    { img: 'widgets-carousel/7.webp' },
                    { img: 'widgets-carousel/8.webp' },
                    { img: 'widgets-carousel/9.webp' },
                    { img: 'widgets-carousel/10.webp' },
                    { img: 'widgets-carousel/11.webp' },
                    { img: 'widgets-carousel/12.webp' },
                    { img: 'widgets-carousel/13.webp' },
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
                <CarouselCategories
                    title=" خرید بر اساس دسته بندی اجناس"
                    data={productCategoryWidget}
                    className="my-5"
                />
            )}

            <SpacialDiscounts
                className=""
                data={latestInChaharSough?.data ?? []}
            />
            <ShowStaticBanner
                img={'/widgets-showStaticBanner/1.webp'}
                imgMobile={'/widgets-showStaticBanner/1m.webp'}
                className="my-5"
            />

            <CategoriesPromotionalStaticBanner
                title=" دسته‌بندی‌های محبوب لوازم آرایشی و مراقبت پوست"
                className="my-10"
                data={[
                    { img: '/widgets-categoryPromotionalBanner/1.webp' },
                    { img: '/widgets-categoryPromotionalBanner/2.webp' },
                    { img: '/widgets-categoryPromotionalBanner/3.webp' },
                    { img: '/widgets-categoryPromotionalBanner/4.webp' },
                ]}
            />
            <ShopByBrand
                title={'محبوب‌ترین برندها'}
                data={[
                    {
                        logo: {
                            link: '/widgets-shopByBrand/1.svg',
                        },
                    },
                    {
                        logo: {
                            link: '/widgets-shopByBrand/2.svg',
                        },
                    },
                    {
                        logo: {
                            link: '/widgets-shopByBrand/3.svg',
                        },
                    },
                    {
                        logo: {
                            link: '/widgets-shopByBrand/4.svg',
                        },
                    },
                    {
                        logo: {
                            link: '/widgets-shopByBrand/5.svg',
                        },
                    },
                    {
                        logo: {
                            link: '/widgets-shopByBrand/6.svg',
                        },
                    },
                    {
                        logo: {
                            link: '/widgets-shopByBrand/7.svg',
                        },
                    },
                ]}
            />

            {hotProductsOfTheWeek && (
                <ShowProductsByGrid
                    className="my-5"
                    {...hotProductsOfTheWeek}
                />
            )}
            {hotProductTorToday && (
                <ShowProductsByGrid className="my-5" {...hotProductTorToday} />
            )}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselTrendingProducts /> */}

            {/* <BannersMiddle /> */}
            {/* {featuredThisWeek && (
                <CarouselProducts {...featuredThisWeek} className="mt-6" />
            )} */}

            {/* {alwaysNeededInHome && <CarouselProducts {...alwaysNeededInHome} />} */}

            <BannersBottom />
            {/* <CarouselCategoriesBottom /> */}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselSparingSaving /> */}

            <div className="py-5 lg:py-10" />
        </>
    )
}
