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
import HeroCarouselLoading from './heroCarousel/HeroCarouselLoading'
import SupportSection from './SupportSection'

type HomePageWidgetsProps = {
    widgetsData: WidgetsDataType
    trendingData?: WidgetsType<ProductPLP>

    className?: string
}

export default function HomePageWidgets({
    widgetsData,
    trendingData,
    className,
}: HomePageWidgetsProps) {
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
        secondThreeBanners,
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

    const CarouselProducts = dynamic(() => import('../carousels/products'), {
        ssr: true,
        loading: () => <CarouselLoadingSsr />,
    })

    const ShowStaticBanner = dynamic(() => import('./ShowStaticBanner'), {
        ssr: true,
        loading: () => <ShowStaticBannerLoading />,
    })
    const ServicesWidget = dynamic(() => import('./Services'), {
        ssr: true,
        loading: () => <ServicesWidgetSkeleton />,
    })
    const HeroCarousel = dynamic(() => import('./heroCarousel/HeroCarousel'), {
        ssr: true,
        loading: () => (
            <HeroCarouselLoading slides={carouselHeroSection?.data ?? []} />
        ),
    })
    const BannersMiddle = dynamic(() => import('../banners/middle'), {
        ssr: true,
    })
    const LastViewProducts = dynamic(
        () => import('../carousels/last-view-products'),
        { ssr: false }
    )
    const BannerGrid = dynamic(() => import('./BannerGrid'), {
        ssr: true,
    })

    return (
        <>
            <div
                id="landing-main"
                className={`mt-5 space-y-5 lg:mt-8 lg:space-y-10 ${className}`}
            >
                {/* اسلایدر */}
                {carouselHeroSection?.data && (
                    <HeroCarousel
                        slides={carouselHeroSection?.data ?? []}
                        showNav={false}
                    />
                )}

                {/* سوالات  */}
                {/* <FaqSection slides={carouselFaqSection?.data ?? []} /> */}

                <ServicesWidget data={serviceBanners?.data ?? []} />

                {/* دسته بندی‌‌ها */}
                {productCategoryWidget && (
                    <CarouselCategories
                        title={productCategoryWidget?.title}
                        data={productCategoryWidget}
                    />
                )}

                {/* پیشنهادات ویژه */}
                <SpecialProducts />

                {/* نخفیف‌ها */}
                {latestInChaharSough?.data &&
                    latestInChaharSough?.data?.length > 0 && (
                        <SpacialDiscounts
                            title={latestInChaharSough?.title}
                            href={latestInChaharSough?.viewAll?.url}
                            data={latestInChaharSough?.data ?? []}
                        />
                    )}

                {/* پرفروش‌ترین‌های امروز */}
                {hotProductTorToday && (
                    <ProductGrid
                        {...hotProductTorToday}
                        subTitle={hotProductTorToday?.description}
                    />
                )}

                {/* بنر۱ */}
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

                {/* ۱ بنر دوتایی */}
                {mostPopularCategories?.data && (
                    <CategoriesPromotionalStaticBanner
                        data={mostPopularCategories?.data?.slice(0, 2) ?? []}
                    />
                )}

                {/* بنر شبکه‌ای */}
                {/* <BannersMiddle {...fiveBanners} /> */}

                {/* پرفروش‌ترین‌های هفته */}
                {/* {hotProductsOfTheWeek && (
                    <ProductGrid
                        {...hotProductsOfTheWeek}
                        subTitle={hotProductsOfTheWeek?.description}
                    />
                )} */}

                {/* ۲ بنر دوتایی */}
                {/* {mostPopularCategories?.data && (
                    <CategoriesPromotionalStaticBanner
                        data={mostPopularCategories?.data?.slice(2, 4) ?? []}
                    />
                )} */}

                {/* جدیدترین محصولات چهارسوق */}
                {newArrivalProducts?.data && (
                    <CarouselProducts
                        title={newArrivalProducts?.title}
                        subTitle={newArrivalProducts?.description}
                        viewAll={newArrivalProducts?.viewAll}
                        data={newArrivalProducts?.data}
                        unmountClassName="[&_.swiper-slide]:w-[268.22px] rtl:[&_.swiper-slide]:ml-[30px] ltr:[&_.swiper-slide]:mr-[30px]"
                    />
                )}

                {/* انتخاب‌های گرم زمستانه */}
                {/* {winterChoices?.data && (
                    <CarouselProducts
                        title={winterChoices?.title}
                        subTitle={winterChoices?.description}
                        viewAll={winterChoices?.viewAll}
                        data={winterChoices?.data}
                        unmountClassName="[&_.swiper-slide]:w-[268.22px] rtl:[&_.swiper-slide]:ml-[30px] ltr:[&_.swiper-slide]:mr-[30px]"
                    />
                )} */}

                {/* ۲ بنر */}
                {/* {superMarketBanners?.data?.[0]?.data?.img?.desktop?.file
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
                )} */}

                {/* دسته بندی کروسل ۱ */}
                {firstFourCategoryBanners?.data && (
                    <CarouselCategoriesGroup
                        data={firstFourCategoryBanners?.data}
                    />
                )}

                {/* بنر ۳ */}
                {/* <ShowStaticBanner
                    href={digitalProductBanners?.data?.[0]?.data?.href}
                    img={
                        digitalProductBanners?.data?.[0]?.data?.img?.desktop
                            ?.file?.link
                    }
                    imgMobile={
                        digitalProductBanners?.data?.[0]?.data?.img?.mobile
                            ?.file?.link
                    }
                /> */}

                {/* برندها */}
                {shopByBrand && (
                    <ShopByBrand
                        title={shopByBrand.title}
                        data={shopByBrand?.data ?? []}
                    />
                )}

                {/* پرطرفدار */}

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

                {/* بنر شبکه‌ایی ۲ */}
                {/* {firstFourBanners?.data?.length && (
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
                )} */}

                {/* دسته بندی کروسل ۲ */}
                {/* <CarouselCategoriesGroup
                    data={secondFourCategoryBanners?.data}
                /> */}

                {/* آیتم‌های اخیراً دیده‌شده */}
                <LastViewProducts />

                {/* ترندها */}
                {/* <CarouselProducts
                    title={trendingData?.title}
                    subTitle={trendingData?.description}
                    viewAll={trendingData?.viewAll}
                    data={trendingData?.data}
                    unmountClassName="[&_.swiper-slide]:w-[268.22px] rtl:[&_.swiper-slide]:ml-[30px] ltr:[&_.swiper-slide]:mr-[30px]"
                /> */}

                {/* بنر شبکه‌ایی ۳*/}
                {blogPostBanner?.data && (
                    <BannerGrid style="1" {...blogPostBanner} />
                )}

                {/* نیاز همیشگی خانه */}
                {/* {alwaysNeededInHome && (
                    <CarouselProducts
                        {...alwaysNeededInHome}
                        unmountClassName="[&_.swiper-slide]:w-[268.22px] rtl:[&_.swiper-slide]:ml-[30px] ltr:[&_.swiper-slide]:mr-[30px]"
                    />
                )} */}

                {/* خدمات */}
                {/* {serviceBanners?.data && (
                    <ServicesWidget
                        data={serviceBanners?.data}
                        title={serviceBanners?.title}
                    />
                )} */}

                {/* بنر ۴ */}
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

                {secondThreeBanners?.data && (
                    <SupportSection data={secondThreeBanners?.data ?? []} />
                )}
            </div>
        </>
    )
}
