import BannersMiddle from '@/components/banners/middle'
import CarouselCategories from '@/components/carousels/categories'
import CarouselProducts from '@/components/carousels/products'
import { fakeDataProduct } from '@/components/carousels/products/fakeData'
import AboutHome from '@/components/homePageWidgets/aboutHome'
import CategoriesPromotionalStaticBanner from '@/components/homePageWidgets/CategoriesPromotionalStaticBanner'
import FaqSection from '@/components/homePageWidgets/FaqSection'
import HeroCarousel from '@/components/homePageWidgets/HeroCarousel'
import { ProductGrid } from '@/components/homePageWidgets/ProductsGrid'
import ServicesWidget from '@/components/homePageWidgets/Services'
import ShopByBrand from '@/components/homePageWidgets/ShopByBrand'
import ShowStaticBanner from '@/components/homePageWidgets/ShowStaticBanner'
import SpacialDiscounts from '@/components/homePageWidgets/SpacialDiscounts'
import { Locale } from '@/i18n/routing'

import bannerDesktop from '@/startSellingWidget/1.webp'
import bannerMobile from '@/startSellingWidget/1m.webp'

import CarouselCategoriesGroup from '@/components/carousels/categories-bottom'
import { BannerGrid } from '@/components/homePageWidgets/BannerGrid'
import getWidgetsData from '@/queries/widgets/getWidgetsData'
import ContainerPrimary from '@/components/containers/primary'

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
        carouselProductTrend,
        firstThreeBanners,
        newArrivalProducts,
        winterChoices,
        customerFavorites,
        fiveBanners,
        superMarketBanners,
        digitalProductBanners,
        firstFourBanners,
    } = widgets

    return (
        <div className="mt-5 space-y-5 lg:mt-8 lg:space-y-10">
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

            {mostPopularCategories?.data && (
                <CategoriesPromotionalStaticBanner
                    // title={mostPopularCategories?.title}

                    data={mostPopularCategories?.data?.slice(0, 2) ?? []}
                />
            )}

            <BannersMiddle {...fiveBanners} />

            {/* fake data */}
            <CarouselProducts
                title="پیشنهادهای محدود به زمان!"
                discountTime="2025-12-31T23:59:59Z"
                subTitle="فرصت را از دست ندهید — تخفیف‌های ویژه‌ای که به‌زودی پایان می‌یابند!"
                viewAll={{
                    url: '/search',
                    exist: true,
                }}
                data={fakeDataProduct}
            />

            {/* fake data */}
            {hotProductsOfTheWeek && (
                <ProductGrid
                    {...hotProductsOfTheWeek}
                    subTitle="محصولاتی که امروز بیشترین فروش را داشته‌اند — ببینید مردم چه چیزی را دوست دارند!"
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
            {superMarketBanners?.data?.[0]?.data?.img?.desktop?.file?.link && (
                <ShowStaticBanner
                    href={superMarketBanners?.data?.[0]?.data?.href}
                    img={
                        superMarketBanners?.data?.[0]?.data?.img?.desktop?.file
                            ?.link
                    }
                    imgMobile={
                        superMarketBanners?.data?.[0]?.data?.img?.mobile?.file
                            ?.link
                    }
                    className="h-[350px]"
                />
            )}

            <CarouselCategoriesGroup />

            {/* fake data */}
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
                    className="h-[350px]"
                />
            )}

            {/* fake data */}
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

            {/* Customer Favorites */}
            <CarouselProducts
                title={customerFavorites?.title}
                subTitle={customerFavorites?.description}
                viewAll={customerFavorites?.viewAll}
                banner={firstThreeBanners?.data?.[0]}
                data={customerFavorites?.data}
            />

            {/* fake data */}
            <CarouselProducts
                title="مجموعه های ویژه"
                subTitle="مجموعه‌هایی منتخب و اختصاصی برای شما — خرید بر اساس موضوع، سبک یا فصل."
                viewAll={{
                    url: '/search',
                    exist: true,
                }}
                data={fakeDataProduct}
            />

            {/* Four banner */}
            {firstFourBanners?.data?.length && (
                <ContainerPrimary className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-4">
                    {firstFourBanners?.data?.map((banner) => (
                        <ShowStaticBanner
                            href={banner?.data?.href}
                            img={banner?.data?.img?.desktop?.file?.link}
                            imgMobile={banner?.data?.img?.mobile?.file?.link}
                            className="max-lg:px-0"
                        />
                    ))}
                </ContainerPrimary>
            )}

            {shopByBrand && (
                <ShopByBrand
                    title={'محبوب‌ترین برندها'}
                    data={shopByBrand?.data ?? []}
                />
            )}

            <CarouselCategoriesGroup />

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselTrendingProducts /> */}

            {/* {featuredThisWeek && (
                <CarouselProducts {...featuredThisWeek} className="mt-6" />
            )} */}

            {alwaysNeededInHome && (
                <CarouselProducts
                    {...alwaysNeededInHome}
                    discountTime="2025-12-31T23:59:59Z"
                />
            )}

            {/* fake data */}
            <CarouselProducts
                title="مواردی که اخیراً دیده‌اید"
                subTitle="از همان‌جایی که رها کرده بودید، ادامه دهید — همه‌ی کالاهای بازدیدشده‌ی اخیر در یک‌جا."
                viewAll={{
                    url: '/search',
                    exist: true,
                }}
                data={fakeDataProduct}
            />

            {/* fake data */}
            <CarouselProducts
                title="ترندهای حال حاضر"
                subTitle="با جدیدترین و پُرطرفدارترین محصولات بازار همراه شوید."
                viewAll={{
                    url: '/search',
                    exist: true,
                }}
                data={fakeDataProduct}
            />

            {/* fake data */}
            <BannerGrid style="1" />

            {/* fake data */}
            <CarouselProducts
                title="هرچیزی که نیاز دارید، همه در یک‌جا!"
                subTitle="تجربه‌ای آسان و کامل از خرید با هزاران محصول تنها با یک کلیک."
                viewAll={{
                    url: '/search',
                    exist: true,
                }}
                data={fakeDataProduct}
            />

            {/* <BannersBottom /> */}
            {serviceBanners?.data && (
                <ServicesWidget
                    data={serviceBanners?.data}
                    title={serviceBanners?.title}
                />
            )}
            <ShowStaticBanner
                href="/landing/seller"
                img={bannerDesktop}
                imgMobile={bannerMobile}
            />

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselSparingSaving /> */}

            <AboutHome params={Promise.resolve({ locale: locale as Locale })} />
        </div>
    )
}
