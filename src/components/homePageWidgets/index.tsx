import { WidgetsDataType } from '@/queries/widgets/getWidgetsData'
import bannerDesktop from '@/startSellingWidget/1.webp'
import bannerMobile from '@/startSellingWidget/1m.webp'
import BannersMiddle from '../banners/middle'
import CarouselCategories from '../carousels/categories'
import CarouselCategoriesGroup from '../carousels/categories-bottom'
import LastViewProducts from '../carousels/last-view-products'
import CarouselProducts from '../carousels/products'
import SpecialProducts from '../carousels/special-products'
import TrendingProductsV2 from '../carousels/trending-products-v2'
import ContainerPrimary from '../containers/primary'
import { BannerGrid } from './BannerGrid'
import CategoriesPromotionalStaticBanner from './CategoriesPromotionalStaticBanner'
import FaqSection from './FaqSection'
import HeroCarousel from './HeroCarousel'
import { ProductGrid } from './ProductsGrid'
import ServicesWidget from './Services'
import ShopByBrand from './ShopByBrand'
import ShowStaticBanner from './ShowStaticBanner'
import SpacialDiscounts from './SpacialDiscounts'
type HomePageWidgetsProps = {
    widgetsData: WidgetsDataType
}

export default function HomePageWidgets({ widgetsData }: HomePageWidgetsProps) {
    const {
        alwaysNeededInHome,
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
        firstThreeBanners,
        newArrivalProducts,
        winterChoices,
        customerFavorites,
        fiveBanners,
        superMarketBanners,
        digitalProductBanners,
        firstFourBanners,
        secondFourCategoryBanners,
        firstFourCategoryBanners,
        blogPostBanner,
        becomeSellerBanner,
    } = widgetsData

    console.log(becomeSellerBanner)

    return (
        <>
            <div
                id="landing-main"
                className="mt-5 space-y-5 lg:mt-8 lg:space-y-10"
            >
                {carouselHeroSection?.data && (
                    <HeroCarousel
                        slides={carouselHeroSection?.data ?? []}
                        showNav={false}
                    />
                )}
                <FaqSection slides={carouselFaqSection?.data ?? []} />

                {productCategoryWidget && (
                    <CarouselCategories
                        title={productCategoryWidget?.title}
                        data={productCategoryWidget}
                    />
                )}

                <SpecialProducts />

                {latestInChaharSough?.data &&
                    latestInChaharSough?.data?.length > 0 && (
                        <SpacialDiscounts
                            title={latestInChaharSough?.title}
                            href={latestInChaharSough?.viewAll?.url}
                            data={latestInChaharSough?.data ?? []}
                        />
                    )}

                {hotProductTorToday && (
                    <ProductGrid
                        {...hotProductTorToday}
                        subTitle={hotProductTorToday?.description}
                    />
                )}

                {boldCategory?.data?.[0]?.data?.img?.desktop?.file?.link && (
                    <ShowStaticBanner
                        href={boldCategory?.data?.[0]?.data?.href}
                        img={
                            boldCategory?.data?.[0]?.data?.img?.desktop?.file
                                ?.link
                        }
                        imgMobile={
                            boldCategory?.data?.[0]?.data?.img?.mobile?.file
                                ?.link
                        }
                        className="h-[222px]"
                    />
                )}

                {mostPopularCategories?.data && (
                    <CategoriesPromotionalStaticBanner
                        data={mostPopularCategories?.data?.slice(0, 2) ?? []}
                    />
                )}

                <BannersMiddle {...fiveBanners} />

                {/* fake data */}
                {/* <CarouselProducts
                title="پیشنهادهای محدود به زمان!"
                discountTime="2025-12-31T23:59:59Z"
                subTitle="فرصت را از دست ندهید — تخفیف‌های ویژه‌ای که به‌زودی پایان می‌یابند!"
                viewAll={{
                    url: '/search',
                    exist: true,
                }}
                data={fakeDataProduct}
            /> */}

                {hotProductsOfTheWeek && (
                    <ProductGrid
                        {...hotProductsOfTheWeek}
                        subTitle={hotProductsOfTheWeek?.description}
                    />
                )}

                {mostPopularCategories?.data && (
                    <CategoriesPromotionalStaticBanner
                        // title={mostPopularCategories?.title}

                        data={mostPopularCategories?.data?.slice(2, 4) ?? []}
                    />
                )}

                {/* new arrive products */}
                <CarouselProducts
                    title={newArrivalProducts?.title}
                    subTitle={newArrivalProducts?.description}
                    viewAll={newArrivalProducts?.viewAll}
                    data={newArrivalProducts?.data}
                />

                {/* Winter products */}
                <CarouselProducts
                    title={winterChoices?.title}
                    subTitle={winterChoices?.description}
                    viewAll={winterChoices?.viewAll}
                    data={winterChoices?.data}
                />

                {/* super market banner */}
                {superMarketBanners?.data?.[0]?.data?.img?.desktop?.file
                    ?.link && (
                    <ShowStaticBanner
                        href={superMarketBanners?.data?.[0]?.data?.href}
                        img={
                            superMarketBanners?.data?.[0]?.data?.img?.desktop
                                ?.file?.link
                        }
                        imgMobile={
                            superMarketBanners?.data?.[0]?.data?.img?.mobile
                                ?.file?.link
                        }
                        className="overflow-hidden lg:max-h-[350px]"
                    />
                )}

                <CarouselCategoriesGroup
                    data={firstFourCategoryBanners?.data}
                />

                {digitalProductBanners?.data?.[0]?.data?.img?.desktop?.file
                    ?.link && (
                    <ShowStaticBanner
                        href={digitalProductBanners?.data?.[0]?.data?.href}
                        img={
                            digitalProductBanners?.data?.[0]?.data?.img?.desktop
                                ?.file?.link
                        }
                        imgMobile={
                            digitalProductBanners?.data?.[0]?.data?.img?.mobile
                                ?.file?.link
                        }
                        className="overflow-hidden lg:max-h-[350px]"
                    />
                )}

                {/* {boldCategory?.data?.[0]?.data?.img?.desktop?.file?.link && (
                <ShowStaticBanner
                    href={boldCategory?.data?.[0]?.data?.href}
                    img={
                        boldCategory?.data?.[0]?.data?.img?.desktop?.file?.link
                    }
                    imgMobile={
                        boldCategory?.data?.[0]?.data?.img?.mobile?.file?.link
                    }
                    className="h-[222px]"
                />
            )} */}

                {/* Customer Favorites */}
                <CarouselProducts
                    title={customerFavorites?.title}
                    subTitle={customerFavorites?.description}
                    viewAll={customerFavorites?.viewAll}
                    banner={firstThreeBanners?.data?.[0]}
                    data={customerFavorites?.data}
                />

                {/* fake data */}
                {/* <CarouselProducts
                title="مجموعه های ویژه"
                subTitle="مجموعه‌هایی منتخب و اختصاصی برای شما — خرید بر اساس موضوع، سبک یا فصل."
                viewAll={{
                    url: '/search',
                    exist: true,
                }}
                data={fakeDataProduct}
            /> */}

                {/* Four banner */}
                {firstFourBanners?.data?.length && (
                    <ContainerPrimary className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-4">
                        {firstFourBanners?.data?.map((banner) => (
                            <ShowStaticBanner
                                key={banner?.brandId}
                                href={banner?.data?.href}
                                img={banner?.data?.img?.desktop?.file?.link}
                                imgMobile={
                                    banner?.data?.img?.mobile?.file?.link
                                }
                                className="max-lg:!px-0"
                            />
                        ))}
                    </ContainerPrimary>
                )}

                {shopByBrand && (
                    <ShopByBrand
                        title={shopByBrand.title}
                        data={shopByBrand?.data ?? []}
                    />
                )}

                <CarouselCategoriesGroup
                    data={secondFourCategoryBanners?.data}
                />

                {/* <CarouselSomeProducts /> */}
                {/* <CarouselTrendingProducts /> */}

                {/* {featuredThisWeek && (
                <CarouselProducts {...featuredThisWeek} className="mt-6" />
            )} */}

                {/* Last View Products */}

                <LastViewProducts />

                {/* Trend Products */}
                <TrendingProductsV2 />

                <BannerGrid style="1" {...blogPostBanner} />

                {alwaysNeededInHome && (
                    <CarouselProducts
                        {...alwaysNeededInHome}
                        // discountTime="2025-12-31T23:59:59Z"
                    />
                )}

                {/* fake data */}
                {/* <CarouselProducts
                title="هرچیزی که نیاز دارید، همه در یک‌جا!"
                subTitle="تجربه‌ای آسان و کامل از خرید با هزاران محصول تنها با یک کلیک."
                viewAll={{
                    url: '/search',
                    exist: true,
                }}
                data={fakeDataProduct}
            /> */}

                {/* <BannersBottom /> */}
                {serviceBanners?.data && (
                    <ServicesWidget
                        data={serviceBanners?.data}
                        title={serviceBanners?.title}
                    />
                )}

                {becomeSellerBanner?.data?.[0]?.data?.img?.desktop?.file
                    ?.link && (
                    <ShowStaticBanner
                        href={becomeSellerBanner?.data?.[0]?.data?.href}
                        img={
                            becomeSellerBanner?.data?.[0]?.data?.img?.desktop
                                ?.file?.link
                        }
                        imgMobile={
                            becomeSellerBanner?.data?.[0]?.data?.img?.mobile
                                ?.file?.link
                        }
                        className="lg:max-h-[350px]"
                    />
                )}

                {/* <CarouselSomeProducts /> */}
                {/* <CarouselSparingSaving /> */}
            </div>
        </>
    )
}
