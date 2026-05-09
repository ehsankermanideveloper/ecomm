'use client'

import dynamic from 'next/dynamic'

import { WidgetsDataType, WidgetsType } from '@/queries/widgets/getWidgetsData'
import { ProductPLP } from '@/queries/productList/getProductList'

import CarouselCategories from '../carousels/categories'
import CarouselCategoriesGroup from '../carousels/categories-bottom'

import CategoriesPromotionalStaticBanner from './CategoriesPromotionalStaticBanner'

import { ProductGrid } from './ProductsGrid'

import ShopByBrand from './ShopByBrand'
import SpacialDiscounts from './SpacialDiscounts'

import CarouselLoadingSsr from '../carousels/products/CarouselLoadingSsr'
import HeroCarouselLoading from './heroCarousel/HeroCarouselLoading'

import LazyRender from './LazyRender'

/* ------------------------------ */
/* Dynamic Imports */
/* ------------------------------ */

const HeroCarousel = dynamic(
    () => import('./heroCarousel/HeroCarousel'),
    {
        ssr: true,
        loading: () => <HeroCarouselLoading slides={[]} />,
    }
)

const ServicesWidget = dynamic(() => import('./Services'), {
    ssr: true,
})

const CarouselProducts = dynamic(
    () => import('../carousels/products'),
    {
        ssr: false,
        loading: () => <CarouselLoadingSsr />,
    }
)

const ShowStaticBanner = dynamic(
    () => import('./ShowStaticBanner'),
    {
        ssr: false,
        loading: () => <div className="h-[200px] animate-pulse rounded-2xl bg-muted" />,
    }
)

const SpecialProducts = dynamic(
    () => import('../carousels/special-products'),
    {
        ssr: false,
        loading: () => <CarouselLoadingSsr />,
    }
)

const LastViewProducts = dynamic(
    () => import('../carousels/last-view-products'),
    {
        ssr: false,
    }
)

const BannerGrid = dynamic(() => import('./BannerGrid'), {
    ssr: false,
})

const SupportSection = dynamic(() => import('./SupportSection'), {
    ssr: false,
})

const AccountDeletionPanel = dynamic(
    () => import('../dashboard/deleteAccount/AccountDeletonPanel'),
    {
        ssr: false,
    }
)

/* ------------------------------ */
/* Types */
/* ------------------------------ */

type HomePageWidgetsProps = {
    widgetsData: WidgetsDataType
    trendingData?: WidgetsType<ProductPLP>
    className?: string
}

/* ------------------------------ */
/* Component */
/* ------------------------------ */

export default function HomePageWidgets({
    widgetsData,
    className,
}: HomePageWidgetsProps) {
    const {
        latestInChaharSough,
        productCategoryWidget,
        hotProductTorToday,
        shopByBrand,
        carouselHeroSection,
        mostPopularCategories,
        boldCategory,
        serviceBanners,
        firstThreeBanners,
        secondThreeBanners,
        newArrivalProducts,
        customerFavorites,
        firstFourCategoryBanners,
        blogPostBanner,
        becomeSellerBanner,
    } = widgetsData

    return (
        <div
            id="landing-main"
            className={`mt-5 space-y-5 lg:mt-8 lg:space-y-10 ${className}`}
        >
            {/* -------------------------------- */}
            {/* Above The Fold */}
            {/* -------------------------------- */}

            <AccountDeletionPanel />

            {/* {carouselHeroSection?.data && (
                <HeroCarousel
                    slides={carouselHeroSection?.data ?? []}
                    showNav={false}
                />
            )} */}

            <ServicesWidget data={serviceBanners?.data ?? []} />

            {/* -------------------------------- */}
            {/* Categories */}
            {/* -------------------------------- */}
{/* 
            <LazyRender fallback={<CarouselLoadingSsr />}>
                {productCategoryWidget && (
                    <CarouselCategories
                        title={productCategoryWidget?.title}
                        data={productCategoryWidget}
                    />
                )}
            </LazyRender> */}

            {/* -------------------------------- */}
            {/* Special Products */}
            {/* -------------------------------- */}

            <LazyRender fallback={<CarouselLoadingSsr />}>
                <SpecialProducts />
            </LazyRender>

            {/* -------------------------------- */}
            {/* Latest Discounts */}
            {/* -------------------------------- */}

            {/* <LazyRender fallback={<CarouselLoadingSsr />}>
                {latestInChaharSough?.data &&
                    latestInChaharSough?.data?.length > 0 && (
                        <SpacialDiscounts
                            title={latestInChaharSough?.title}
                            href={latestInChaharSough?.viewAll?.url}
                            data={latestInChaharSough?.data ?? []}
                        />
                    )}
            </LazyRender> */}

            {/* -------------------------------- */}
            {/* Hot Products Today */}
            {/* -------------------------------- */}

            <LazyRender fallback={<CarouselLoadingSsr />}>
                {hotProductTorToday && (
                    <ProductGrid
                        {...hotProductTorToday}
                        subTitle={hotProductTorToday?.description}
                    />
                )}
            </LazyRender>

            {/* -------------------------------- */}
            {/* Banner */}
            {/* -------------------------------- */}

            {/* <LazyRender
                fallback={
                    <div className="h-[220px] animate-pulse rounded-2xl bg-muted" />
                }
            >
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
            </LazyRender> */}

            {/* -------------------------------- */}
            {/* Promotional Banners */}
            {/* -------------------------------- */}

            {/* <LazyRender
                fallback={
                    <div className="grid grid-cols-2 gap-4">
                        <div className="h-[180px] animate-pulse rounded-2xl bg-muted" />
                        <div className="h-[180px] animate-pulse rounded-2xl bg-muted" />
                    </div>
                }
            >
                {mostPopularCategories?.data && (
                    <CategoriesPromotionalStaticBanner
                        data={mostPopularCategories?.data?.slice(0, 2) ?? []}
                    />
                )}
            </LazyRender> */}

            {/* -------------------------------- */}
            {/* New Arrival Products */}
            {/* -------------------------------- */}

            {/* <LazyRender fallback={<CarouselLoadingSsr />}>
                {newArrivalProducts?.data && (
                    <CarouselProducts
                        title={newArrivalProducts?.title}
                        subTitle={newArrivalProducts?.description}
                        viewAll={newArrivalProducts?.viewAll}
                        data={newArrivalProducts?.data}
                        unmountClassName="[&_.swiper-slide]:w-[268.22px] rtl:[&_.swiper-slide]:ml-[30px] ltr:[&_.swiper-slide]:mr-[30px]"
                    />
                )}
            </LazyRender> */}

            {/* -------------------------------- */}
            {/* Categories Group */}
            {/* -------------------------------- */}
{/* 
            <LazyRender
                fallback={
                    <div className="h-[250px] animate-pulse rounded-2xl bg-muted" />
                }
            >
                {firstFourCategoryBanners?.data && (
                    <CarouselCategoriesGroup
                        data={firstFourCategoryBanners?.data}
                    />
                )}
            </LazyRender> */}

            {/* -------------------------------- */}
            {/* Brands */}
            {/* -------------------------------- */}

            {/* <LazyRender fallback={<CarouselLoadingSsr />}>
                {shopByBrand && (
                    <ShopByBrand
                        title={shopByBrand.title}
                        data={shopByBrand?.data ?? []}
                    />
                )}
            </LazyRender> */}

            {/* -------------------------------- */}
            {/* Customer Favorites */}
            {/* -------------------------------- */}
{/* 
            <LazyRender fallback={<CarouselLoadingSsr />}>
                {firstThreeBanners?.data && (
                    <CarouselProducts
                        title={customerFavorites?.title}
                        subTitle={customerFavorites?.description}
                        viewAll={customerFavorites?.viewAll}
                        banner={firstThreeBanners?.data?.[0]}
                        data={customerFavorites?.data}
                        unmountClassName="[&_.swiper-slide]:w-[268.22px] rtl:[&_.swiper-slide]:ml-[30px] ltr:[&_.swiper-slide]:mr-[30px]"
                    />
                )}
            </LazyRender> */}

            {/* -------------------------------- */}
            {/* Recently Viewed */}
            {/* -------------------------------- */}

            {/* <LazyRender fallback={<CarouselLoadingSsr />}>
                <LastViewProducts />
            </LazyRender> */}

            {/* -------------------------------- */}
            {/* Blog Banner */}
            {/* -------------------------------- */}

            {/* <LazyRender
                fallback={
                    <div className="h-[400px] animate-pulse rounded-2xl bg-muted" />
                }
            >
                {blogPostBanner?.data && (
                    <BannerGrid style="1" {...blogPostBanner} />
                )}
            </LazyRender> */}

            {/* -------------------------------- */}
            {/* Become Seller */}
            {/* -------------------------------- */}

            {/* <LazyRender
                fallback={
                    <div className="h-[240px] animate-pulse rounded-2xl bg-muted" />
                }
            >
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
                        title={
                            becomeSellerBanner?.title ||
                            'سایر خدمات چهارسوق در یک نگاه'
                        }
                    />
                )}
            </LazyRender> */}

            {/* -------------------------------- */}
            {/* Support Section */}
            {/* -------------------------------- */}

            <LazyRender
                fallback={
                    <div className="h-[300px] animate-pulse rounded-2xl bg-muted" />
                }
            >
                {secondThreeBanners?.data && (
                    <SupportSection data={secondThreeBanners?.data ?? []} />
                )}
            </LazyRender>
        </div>
    )
}