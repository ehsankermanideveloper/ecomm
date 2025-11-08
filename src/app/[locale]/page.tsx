import CarouselCategories from '@/components/carousels/categories'
import CarouselProducts from '@/components/carousels/products'
import { fakeDataProduct } from '@/components/carousels/products/fakeData'
import CategoriesPromotionalStaticBanner from '@/components/homePageWidgets/CategoriesPromotionalStaticBanner'
import FaqSection from '@/components/homePageWidgets/FaqSection'
import HeroCarousel from '@/components/homePageWidgets/HeroCarousel'
import { ProductGrid } from '@/components/homePageWidgets/ProductsGrid'
import ServicesWidget from '@/components/homePageWidgets/Services'
import ShopByBrand from '@/components/homePageWidgets/ShopByBrand'
import ShowProductsByGrid from '@/components/homePageWidgets/ShowProductsByGrid'
import ShowStaticBanner from '@/components/homePageWidgets/ShowStaticBanner'
import SpacialDiscounts from '@/components/homePageWidgets/SpacialDiscounts'

import getWidgetsData from '@/queries/widgets/getWidgetsData'

export default async function IndexPage({
    params: { locale },
}: {
    params: { locale: string }
}) {
    const widgets = await getWidgetsData({ locale })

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
    } = widgets

    return (
        <div className="my-8 flex flex-col justify-start gap-10">
            {carouselHeroSection?.data && (
                <HeroCarousel
                    slides={carouselHeroSection?.data ?? []}
                    showNav={false}
                />
            )}
            <FaqSection slides={carouselFaqSection?.data ?? []} />
            {productCategoryWidget && (
                <CarouselCategories
                    title=" خرید بر اساس دسته بندی اجناس"
                    data={productCategoryWidget}
                />
            )}

            {/* fake data */}
            <CarouselProducts
                title="پیشنهادهای ویژه برای شما"
                subTitle="پیشنهادهایی بر اساس سلیقه و عادت‌های خرید شما."
                viewAll={{
                    url: '/search',
                    exist: true,
                }}
                data={fakeDataProduct}
            />

            {latestInChaharSough?.data &&
                latestInChaharSough?.data?.length > 0 && (
                    <SpacialDiscounts
                        title={latestInChaharSough?.title}
                        href={latestInChaharSough?.viewAll?.url}
                        data={latestInChaharSough?.data ?? []}
                    />
                )}

            {hotProductsOfTheWeek && (
                <ProductGrid
                    {...hotProductsOfTheWeek}
                    subTitle="محصولاتی که امروز بیشترین فروش را داشته‌اند — ببینید مردم چه چیزی را دوست دارند!"
                />
            )}

            {mostPopularCategories?.data && (
                <CategoriesPromotionalStaticBanner
                    // title={mostPopularCategories?.title}

                    data={mostPopularCategories?.data?.slice(0, 2) ?? []}
                />
            )}

            {/* fake data */}
            <CarouselProducts
                title="تازه‌رسیده‌ها"
                subTitle="اولین کسی باشید که محصولات جدید را مشاهده و خریداری می‌کند."
                viewAll={{
                    url: '/search',
                    exist: true,
                }}
                data={fakeDataProduct}
            />

            {/* {hotProductsOfTheWeek && (
                <ShowProductsByGrid {...hotProductsOfTheWeek} />
            )} */}

            {boldCategory?.data?.[0]?.data?.img?.desktop?.file?.link && (
                <ShowStaticBanner
                    href={boldCategory?.data?.[0]?.data?.href}
                    img={
                        boldCategory?.data?.[0]?.data?.img?.desktop?.file?.link
                    }
                    imgMobile={
                        boldCategory?.data?.[0]?.data?.img?.mobile?.file?.link
                    }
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

                    data={mostPopularCategories?.data?.slice(2, 4) ?? []}
                />
            )}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselTrendingProducts /> */}

            {/* <BannersMiddle /> */}
            {/* {featuredThisWeek && (
                <CarouselProducts {...featuredThisWeek} className="mt-6" />
            )} */}

            {alwaysNeededInHome && <CarouselProducts {...alwaysNeededInHome} />}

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
            />
            {/* <CarouselCategoriesBottom /> */}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselSparingSaving /> */}
        </div>
    )
}
