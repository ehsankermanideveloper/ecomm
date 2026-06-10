import dynamic from 'next/dynamic'

import { WidgetsDataType } from '@/queries/widgets/getWidgetsData'

import CarouselCategories from '../carousels/categories'
import CarouselCategoriesGroup from '../carousels/categories-bottom'
import CarouselLoadingSsr from '../carousels/products/CarouselLoadingSsr'
import SpecialProducts from '../carousels/special-products'
import AccountDeletionPanel from '../dashboard/deleteAccount/AccountDeletionPanel'

import BannerGrid from './BannerGrid'
import CategoriesPromotionalStaticBanner from './CategoriesPromotionalStaticBanner'
import HeroCarousel from './heroCarousel/HeroCarousel'
import { ProductGrid } from './ProductsGrid'
import ServicesWidget from './Services'
import ShopByBrand from './ShopByBrand'
import ShowStaticBanner from './ShowStaticBanner'
import SpacialDiscounts from './SpacialDiscounts'
import SupportSection from './SupportSection'

// Hoist dynamic() calls to module scope so they are NOT recreated on every
// render. Defining them inside the component body forces React to treat them
// as new component types each render, which destroys the lazy-loading state
// and causes unmount/remount of the entire subtree.
const CarouselProducts = dynamic(() => import('../carousels/products'), {
    ssr: true,
    loading: () => <CarouselLoadingSsr />,
})

// User-specific & below-the-fold => keep client-only and lazy.
const LastViewProducts = dynamic(
    () => import('../carousels/last-view-products'),
    { ssr: false }
)

type HomePageWidgetsProps = {
    widgetsData: WidgetsDataType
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
            className={`mt-5 space-y-5 lg:mt-8 lg:space-y-10 ${className ?? ''}`}
        >
            <AccountDeletionPanel />

            {carouselHeroSection?.data && (
                <HeroCarousel
                    slides={carouselHeroSection?.data ?? []}
                    showNav={false}
                />
            )}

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
                    img={boldCategory?.data?.[0]?.data?.img?.desktop?.file?.link}
                    imgMobile={
                        boldCategory?.data?.[0]?.data?.img?.mobile?.file?.link
                    }
                />
            )}

            {/* ۱ بنر دوتایی */}
            {mostPopularCategories?.data && (
                <CategoriesPromotionalStaticBanner
                    data={mostPopularCategories?.data?.slice(0, 2) ?? []}
                />
            )}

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

            {/* دسته بندی کروسل ۱ */}
            {firstFourCategoryBanners?.data && (
                <CarouselCategoriesGroup data={firstFourCategoryBanners?.data} />
            )}

            {/* برندها */}
            {shopByBrand && (
                <ShopByBrand
                    title={shopByBrand.title}
                    subTitle={shopByBrand.description}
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

            {/* آیتم‌های اخیراً دیده‌شده */}
            <LastViewProducts />

            {/* بنر شبکه‌ایی ۳*/}
            {blogPostBanner?.data && (
                <BannerGrid style="1" {...blogPostBanner} />
            )}

            {/* بنر ۴ */}
            {becomeSellerBanner?.data?.[0]?.data?.img?.desktop?.file?.link && (
                <ShowStaticBanner
                    width={1400}
                    height={400}
                    href={becomeSellerBanner?.data?.[0]?.data?.href}
                    img={
                        becomeSellerBanner?.data?.[0]?.data?.img?.desktop?.file
                            ?.link
                    }
                    imgMobile={
                        becomeSellerBanner?.data?.[0]?.data?.img?.mobile?.file
                            ?.link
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
    )
}
