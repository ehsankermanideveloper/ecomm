import CarouselCategories from '@/components/carousels/categories'
import CategoriesPromotionalStaticBanner from '@/components/homePageWidgets/CategoriesPromotionalStaticBanner'
import FaqSection from '@/components/homePageWidgets/FaqSection'
import HeroCarousel from '@/components/homePageWidgets/HeroCarousel'
import ServicesWidget from '@/components/homePageWidgets/Services'
import ShopByBrand from '@/components/homePageWidgets/ShopByBrand'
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
        // alwaysNeededInHome,
        // featuredThisWeek,
        latestInChaharSough,
        productCategoryWidget,
        hotProductTorToday,
        hotProductsOfTheWeek,
        shopByBrand,
        carouselHeroSection,
        mostPopularCategories,
        boldCategory,
        serviceBanners,
        carouselFaqSection,
    } = widgets

    return (
        <>
            {carouselHeroSection?.data && (
                <HeroCarousel
                    className="mt-5"
                    slides={carouselHeroSection?.data ?? []}
                />
            )}
            <FaqSection
                className="my-10"
                slides={carouselFaqSection?.data ?? []}
            />
            {productCategoryWidget && (
                <CarouselCategories
                    title=" خرید بر اساس دسته بندی اجناس"
                    data={productCategoryWidget}
                    className="my-5"
                />
            )}

            {latestInChaharSough?.data &&
                latestInChaharSough?.data?.length > 0 && (
                    <SpacialDiscounts
                        href={latestInChaharSough?.viewAll?.url}
                        className=""
                        data={latestInChaharSough?.data ?? []}
                    />
                )}

            {boldCategory?.data?.[0]?.data?.img?.desktop?.file?.link && (
                <ShowStaticBanner
                    href={boldCategory?.data?.[0]?.data?.href}
                    img={
                        boldCategory?.data?.[0]?.data?.img?.desktop?.file?.link
                    }
                    imgMobile={
                        boldCategory?.data?.[0]?.data?.img?.mobile?.file?.link
                    }
                    className="my-5"
                />
            )}

            {mostPopularCategories?.data && (
                <CategoriesPromotionalStaticBanner
                    // title={mostPopularCategories?.title}
                    className="my-10"
                    data={mostPopularCategories?.data?.slice(0, 2) ?? []}
                />
            )}
            {hotProductsOfTheWeek && (
                <ShowProductsByGrid
                    className="my-12"
                    {...hotProductsOfTheWeek}
                />
            )}
            {shopByBrand && (
                <ShopByBrand
                    title={'محبوب‌ترین برندها'}
                    data={shopByBrand?.data ?? []}
                />
            )}
            {mostPopularCategories?.data && (
                <CategoriesPromotionalStaticBanner
                    // title={mostPopularCategories?.title}
                    className="my-10"
                    data={mostPopularCategories?.data?.slice(2, 4) ?? []}
                />
            )}

            {hotProductTorToday && (
                <ShowProductsByGrid className="my-12" {...hotProductTorToday} />
            )}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselTrendingProducts /> */}

            {/* <BannersMiddle /> */}
            {/* {featuredThisWeek && (
                <CarouselProducts {...featuredThisWeek} className="mt-6" />
            )} */}

            {/* {alwaysNeededInHome && <CarouselProducts {...alwaysNeededInHome} />} */}

            {/* <BannersBottom /> */}
            {serviceBanners?.data && (
                <ServicesWidget
                    data={serviceBanners?.data}
                    title={serviceBanners?.title}
                />
            )}
            <ShowStaticBanner
                href="/landing/seller"
                img={'/startSellingWidget/1.webp'}
                imgMobile={'/startSellingWidget/1m.webp'}
                className="my-4 lg:px-4"
            />
            {/* <CarouselCategoriesBottom /> */}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselSparingSaving /> */}

            <div className="py-5 lg:py-10" />
        </>
    )
}
