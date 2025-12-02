import CarouselCategories from '@/components/carousels/categories'
import AboutHome from '@/components/homePageWidgets/aboutHome'
import CategoriesPromotionalStaticBanner from '@/components/homePageWidgets/CategoriesPromotionalStaticBanner'
import FaqSection from '@/components/homePageWidgets/FaqSection'
import HeroCarousel from '@/components/homePageWidgets/HeroCarousel'
import ServicesWidget from '@/components/homePageWidgets/Services'
import ShopByBrand from '@/components/homePageWidgets/ShopByBrand'
import ShowProductsByGrid from '@/components/homePageWidgets/ShowProductsByGrid'
import ShowStaticBanner from '@/components/homePageWidgets/ShowStaticBanner'
import SpacialDiscounts from '@/components/homePageWidgets/SpacialDiscounts'
import { Locale } from '@/i18n/routing'
import getWidgetsData from '@/queries/widgets/getWidgetsData'
import imageDesktop from '@/startSellingWidget/1.webp'
import imageMobile from '@/startSellingWidget/1m.webp'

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

    console.log(widgets)

    return (
        <div className="mt-8 flex flex-col justify-start gap-10">
            {carouselHeroSection?.data && (
                <HeroCarousel
                    className=""
                    slides={carouselHeroSection?.data ?? []}
                />
            )}
            <FaqSection className="" slides={carouselFaqSection?.data ?? []} />
            {productCategoryWidget && (
                <CarouselCategories
                    title=" خرید بر اساس دسته بندی اجناس"
                    data={productCategoryWidget}
                    className=""
                />
            )}

            {latestInChaharSough?.data &&
                latestInChaharSough?.data?.length > 0 && (
                    <SpacialDiscounts
                        title={latestInChaharSough?.title}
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
                    className=""
                />
            )}

            {mostPopularCategories?.data && (
                <CategoriesPromotionalStaticBanner
                    // title={mostPopularCategories?.title}
                    className=""
                    data={mostPopularCategories?.data?.slice(0, 2) ?? []}
                />
            )}
            {hotProductsOfTheWeek && (
                <ShowProductsByGrid className="" {...hotProductsOfTheWeek} />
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
                    className=""
                    data={mostPopularCategories?.data?.slice(2, 4) ?? []}
                />
            )}

            {hotProductTorToday && (
                <ShowProductsByGrid className="" {...hotProductTorToday} />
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
                img={imageDesktop}
                imgMobile={imageMobile}
                className="lg:px-4"
            />
            {/* <CarouselCategoriesBottom /> */}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselSparingSaving /> */}

            <AboutHome params={Promise.resolve({ locale: locale as Locale })} />
        </div>
    )
}
