import { WidgetsDataType, WidgetsType } from '@/queries/widgets/getWidgetsData'

import CarouselCategories from '../carousels/categories'
import CarouselCategoriesGroup from '../carousels/categories-bottom'

import ContainerPrimary from '../containers/primary'

import CategoriesPromotionalStaticBanner from './CategoriesPromotionalStaticBanner'
import FaqSection from './FaqSection'

import { ProductGrid } from './ProductsGrid'
import { ServicesWidgetSkeleton } from './Services'
import ShopByBrand from './ShopByBrand'
import { ShowStaticBannerLoading } from './ShowStaticBanner'
import SpacialDiscounts from './SpacialDiscounts'

import { ProductPLP } from '@/queries/productList/getProductList'
import dynamic from 'next/dynamic'
import CarouselLoadingSsr from '../carousels/products/CarouselLoadingSsr'
import SpecialProducts from '../carousels/special-products'
import HeroCarousel from './heroCarousel/HeroCarousel'

type HomePageWidgetsProps = {
    widgetsData: WidgetsDataType
    trendingData?: WidgetsType<ProductPLP>
    isMobile: boolean
    className?: string
}

export default function HomePageWidgets({
    widgetsData,
    isMobile,
    trendingData,
    className,
}: HomePageWidgetsProps) {
    const CarouselProducts = dynamic(() => import('../carousels/products'), {
        ssr: false,
        loading: () => <CarouselLoadingSsr skeletonCount={isMobile ? 2 : 6} />,
    })

    const ShowStaticBanner = dynamic(() => import('./ShowStaticBanner'), {
        ssr: false,
        loading: () => <ShowStaticBannerLoading isMobile={isMobile} />,
    })
    const ServicesWidget = dynamic(() => import('./Services'), {
        ssr: false,
        loading: () => <ServicesWidgetSkeleton isMobile={isMobile} />,
    })
    const BannersMiddle = dynamic(() => import('../banners/middle'), {
        ssr: false,
    })
    const LastViewProducts = dynamic(
        () => import('../carousels/last-view-products'),
        { ssr: false }
    )
    const BannerGrid = dynamic(() => import('./BannerGrid'), {
        ssr: false,
    })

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
                className={`mt-5 space-y-5 lg:mt-8 lg:space-y-10 ${className}`}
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
                        isMobile={isMobile}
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
                <BannersMiddle isMobile={isMobile} {...fiveBanners} />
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
                <CarouselProducts
                    isMobile={isMobile}
                    title={newArrivalProducts?.title}
                    subTitle={newArrivalProducts?.description}
                    viewAll={newArrivalProducts?.viewAll}
                    data={newArrivalProducts?.data}
                />
                <CarouselProducts
                    isMobile={isMobile}
                    title={winterChoices?.title}
                    subTitle={winterChoices?.description}
                    viewAll={winterChoices?.viewAll}
                    data={winterChoices?.data}
                />
                {superMarketBanners?.data?.[0]?.data?.img?.desktop?.file
                    ?.link && (
                    <ShowStaticBanner
                        isMobile={isMobile}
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
                <ShowStaticBanner
                    isMobile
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
                
                <CarouselProducts
                    isMobile={isMobile}
                    title={customerFavorites?.title}
                    subTitle={customerFavorites?.description}
                    viewAll={customerFavorites?.viewAll}
                    banner={firstThreeBanners?.data?.[0]}
                    data={customerFavorites?.data}
                />
                {firstFourBanners?.data?.length && (
                    <ContainerPrimary className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-4">
                        {firstFourBanners?.data?.map((banner) => (
                            <ShowStaticBanner
                                isMobile={isMobile}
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
                
                <CarouselProducts
                    isMobile={isMobile}
                    title={trendingData?.title}
                    subTitle={trendingData?.description}
                    viewAll={trendingData?.viewAll}
                    data={trendingData?.data}
                />
                <BannerGrid isMobile={isMobile} style="1" {...blogPostBanner} />
                {alwaysNeededInHome && (
                    <CarouselProducts
                        isMobile={isMobile}
                        {...alwaysNeededInHome}
                    />
                )}
                {serviceBanners?.data && (
                    <ServicesWidget
                        isMobile={isMobile}
                        data={serviceBanners?.data}
                        title={serviceBanners?.title}
                    />
                )}
                {becomeSellerBanner?.data?.[0]?.data?.img?.desktop?.file
                    ?.link && (
                    <ShowStaticBanner
                        isMobile={isMobile}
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
