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
import { isMobileFromRequest } from '@/lib/isMobileFromRequest'
type HomePageWidgetsProps = {
    widgetsData: WidgetsDataType
}

import { headers } from 'next/headers'
import { userAgent } from 'next/server'

export default function HomePageWidgets({ widgetsData }: HomePageWidgetsProps) {
    const ua = userAgent({ headers: headers() })
    const isMobile = ua.device.type === 'mobile'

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

    return (
        <>
            <div
                id="landing-main"
                className="mt-5 space-y-5 lg:mt-8 lg:space-y-10"
            >
                {carouselHeroSection?.data && (
                    <HeroCarousel
                        isMobile={isMobile}
                        slides={carouselHeroSection?.data ?? []}
                        showNav={false}
                    />
                )}
                <FaqSection
                    isMobile={isMobile}
                    slides={carouselFaqSection?.data ?? []}
                />
                {productCategoryWidget && (
                    <CarouselCategories
                        isMobile={isMobile}
                        title={productCategoryWidget?.title}
                        data={productCategoryWidget}
                    />
                )}

                <SpecialProducts isMobile={isMobile} />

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
                    />
                )}

                {mostPopularCategories?.data && (
                    <CategoriesPromotionalStaticBanner
                        isMobile={isMobile}
                        data={mostPopularCategories?.data?.slice(0, 2) ?? []}
                    />
                )}

                <BannersMiddle {...fiveBanners} />

                {hotProductsOfTheWeek && (
                    <ProductGrid
                        {...hotProductsOfTheWeek}
                        subTitle={hotProductsOfTheWeek?.description}
                    />
                )}

                {mostPopularCategories?.data && (
                    <CategoriesPromotionalStaticBanner
                        isMobile={isMobile}
                        data={mostPopularCategories?.data?.slice(2, 4) ?? []}
                    />
                )}

                {/* <CarouselProducts
                    isMobile={isMobile}
                    title={newArrivalProducts?.title}
                    subTitle={newArrivalProducts?.description}
                    viewAll={newArrivalProducts?.viewAll}
                    data={newArrivalProducts?.data}
                    /> */}

                {/* <CarouselProducts
                    isMobile={isMobile}
                    title={winterChoices?.title}
                    subTitle={winterChoices?.description}
                    viewAll={winterChoices?.viewAll}
                    data={winterChoices?.data}
                    /> */}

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
                    />
                )}

                {/* <CarouselProducts
                    isMobile={isMobile}
                    title={customerFavorites?.title}
                    subTitle={customerFavorites?.description}
                    viewAll={customerFavorites?.viewAll}
                    banner={firstThreeBanners?.data?.[0]}
                    data={customerFavorites?.data}
                    /> */}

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

                <LastViewProducts isMobile={isMobile} />

                <TrendingProductsV2 isMobile={isMobile} />

                <BannerGrid style="1" {...blogPostBanner} />

                {/* {alwaysNeededInHome && (
                    <CarouselProducts
                    isMobile={isMobile}
                    {...alwaysNeededInHome}
                    
                    />
                    )} */}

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
                    />
                )}
            </div>
        </>
    )
}
