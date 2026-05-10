import { CarouselCategoriesGroupTypeData } from '@/components/carousels/categories-bottom'

import { ProductPLP } from '../productList/getProductList'
import { Response } from '../types'
import { Locale } from '@/i18n/routing'
import { defaultLocale } from '@/config'
import { getCustomerCityIdFromServerCookies } from '@/feature/customerCity/cookie.server'

export enum Device {
    'desktop',
    'mobile',
}
export type MainCategory = {
    id: string
    name: string
    slug: string
    description: string
    priority: number
    parentId: string
    galleries: [
        {
            id: string
            file: {
                link: string
            }
        },
    ]
}

export type BannerData = {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: string
    group: string
    type: string
    productId: null
    categoryId: null
    brandId: null

    priority: number
    data: {
        img: {
            desktop: {
                caption?: string
                id: string
                file: {
                    link: string
                    mimeType: string
                }
                device: Device
            }
            mobile: {
                caption?: string
                id: string
                file: {
                    link: string
                    mimeType: string
                }
                device: Device
            }
        }
        href: string
    }
}

export enum WidgetItemTypeEnum {
    CATEGORY = 'CATEGORY',
    PRODUCT = 'PRODUCT',
    BANNER = 'BANNER',
}

export enum WidgetItemGroupEnum {
    MAIN_CATEGORY = 'MAIN_CATEGORIES',
    FIRST_FULL_BANNER = 'FIRST_FULL_BANNERS',
    PRODUCT_CATEGORY = 'PRODUCT_CATEGORIES',
    MOST_POPULAR_PRODUCT = 'MOST_POPULAR_PRODUCTS',
    MOST_SOLD_PRODUCT = 'MOST_SOLD_PRODUCTS',
    MOST_VIEWED_PRODUCT = 'MOST_VIEWED_PRODUCTS',
    ALWAYS_NEEDED_IN_HOME = 'ALWAYS_NEEDED_IN_HOME',
    FEATURED_THIS_WEEK = 'FEATURED_THIS_WEEK',
    LATEST_IN_CHAHAR_SOUGH = 'LATEST_IN_CHAHAR_SOUGH',
    CAROUSEL_HERO_SECTION = 'CAROUSEL_HERO_SECTION',
    CAROUSEL_FAQ_SECTION = 'CAROUSEL_FAQ_SECTION',
    hot_products_of_the_week = 'hot_products_of_the_week',
    hot_product_for_today = 'hot_product_for_today',
    BOLD_CATEGORY = 'BOLD_CATEGORY',
    FIRST_FOUR_CATEGORY_BANNERS = 'FIRST_FOUR_CATEGORY_BANNERS',
    SECOND_FOUR_CATEGORY_BANNERS = 'SECOND_FOUR_CATEGORY_BANNERS',
}

export enum WidgetItemDataImageDeviceEnum {
    DESKTOP = 'desktop',
    MOBILE = 'mobile',
    TABLET = 'tablet',
}

export interface WidgetsType<T> {
    title?: string
    description?: string
    typeName?: string
    data?: T[]
    viewAll?: {
        exist: boolean
        url: string
    }
}
export type ShopByBrandItem = {
    id: string
    createdAt: string
    updatedAt: string
    name: string
    slug: string
    title: string
    description: string
    code: string
    status: number
    metaTitle: string
    metaDescription: string
    seoKeywords: string
    totalProductsCount: number
    logo: {
        id: string
        link: string
    }
}

export interface MostPopularProductsWidget extends WidgetsType<ProductPLP> {
    typeName?: 'most_popular_products'
}
export interface MostSoldProductsWidget extends WidgetsType<ProductPLP> {
    typeName?: 'most_sold_products'
}
export interface MostViewedProductsWidget extends WidgetsType<ProductPLP> {
    typeName?: 'most_viewed_products'
}
export interface ProductCategoryWidget extends WidgetsType<ProductPLP> {
    typeName?: 'product_categories'
}
export interface AlwaysNeededInHome extends WidgetsType<ProductPLP> {
    typeName?: 'always_needed_in_home'
}
export interface FeaturedThisWeek extends WidgetsType<ProductPLP> {
    typeName?: 'featured_this_week'
}
export interface FirstFullBanners extends WidgetsType<ProductPLP> {
    typeName?: 'first_full_banners'
}
export interface LatestInChaharSough extends WidgetsType<ProductPLP> {
    typeName?: 'latest_in_chahar_sough' | 'MAIN_DISCOUNTED_PRODUCTS'
}
export interface HotProductTorToday extends WidgetsType<ProductPLP> {
    typeName?: 'hot_product_for_today'
}
export interface HotProductsOfTheWeek extends WidgetsType<ProductPLP> {
    typeName?: 'hot_products_of_the_week'
}
export interface ShopByBrandWidget extends WidgetsType<ShopByBrandItem> {
    typeName?: 'shop_by_brand'
}
export interface CarouselHeroSection extends WidgetsType<BannerData> {
    typeName?: 'carousel_hero_section'
}
export interface MostPopularCategories extends WidgetsType<BannerData> {
    typeName?: 'most_popular_categories'
}
export interface BoldCategory extends WidgetsType<BannerData> {
    typeName?: 'bold_category'
}
export interface ServiceBanners extends WidgetsType<BannerData> {
    typeName?: 'service_banners'
}
export interface FiveBanners extends WidgetsType<BannerData> {
    typeName?: 'five_sections_banners'
}
export interface SuperMarketBanners extends WidgetsType<BannerData> {
    typeName?: 'supermarket_banners'
}
export interface DigitalProductBanners extends WidgetsType<BannerData> {
    typeName?: 'digital_products_banners'
}
export interface BlogPostBanner extends WidgetsType<BannerData> {
    typeName?: 'blog_post_banner'
}
export interface FirstFourBanners extends WidgetsType<BannerData> {
    typeName?: 'first_four_sections_banners'
}
export interface FirstThreeBanners extends WidgetsType<BannerData> {
    typeName?: 'first_three_in_row_banners'
}
export interface SecondThreeBanners extends WidgetsType<BannerData> {
    typeName?: 'second_three_in_row_banners'
}
export interface NewArrivalProducts extends WidgetsType<ProductPLP> {
    typeName?: 'new_arrival_products'
}
export interface WinterChoices extends WidgetsType<ProductPLP> {
    typeName?: 'winter_choices'
}
export interface CustomerFavorites extends WidgetsType<ProductPLP> {
    typeName?: 'customer_favorites'
}
export interface CarouselFaqSection extends WidgetsType<BannerData> {
    typeName?: 'carousel_faq_section'
}
export interface CarouselProductTrend extends WidgetsType<ProductPLP> {
    typeName?: 'carousel_trend_product'
}

export interface SecondFourCategoryBanners
    extends WidgetsType<CarouselCategoriesGroupTypeData> {
    typeName?: 'second_four_category_banners'
}
export interface FirstFourCategoryBanners
    extends WidgetsType<CarouselCategoriesGroupTypeData> {
    typeName?: 'first_four_category_banners'
}
export interface BecomeSellerBanner extends WidgetsType<BannerData> {
    typeName?: 'become_seller_banner'
}

export type WidgetsDataType = {
    mostPopularProductsWidget: MostPopularProductsWidget | null
    mostSoldProductsWidget: MostSoldProductsWidget | null
    mostViewedProductsWidget: MostViewedProductsWidget | null
    productCategoryWidget: ProductCategoryWidget | null
    alwaysNeededInHome: AlwaysNeededInHome | null
    featuredThisWeek: FeaturedThisWeek | null
    firstFullBanners: FirstFullBanners | null
    latestInChaharSough: LatestInChaharSough | null
    hotProductsOfTheWeek: HotProductsOfTheWeek | null
    hotProductTorToday: HotProductTorToday | null
    shopByBrand: ShopByBrandWidget | null
    carouselHeroSection: CarouselHeroSection | null
    mostPopularCategories: MostPopularCategories | null
    boldCategory: BoldCategory | null
    serviceBanners: ServiceBanners | null
    carouselFaqSection: CarouselFaqSection | null
    carouselProductTrend?: CarouselProductTrend
    fiveBanners?: FiveBanners
    superMarketBanners?: SuperMarketBanners
    digitalProductBanners?: DigitalProductBanners
    firstFourBanners?: FirstFourBanners
    firstThreeBanners?: FirstThreeBanners
    secondThreeBanners?: SecondThreeBanners
    newArrivalProducts?: NewArrivalProducts
    winterChoices?: WinterChoices
    customerFavorites?: CustomerFavorites
    secondFourCategoryBanners?: SecondFourCategoryBanners
    firstFourCategoryBanners?: FirstFourCategoryBanners
    blogPostBanner?: BlogPostBanner
    becomeSellerBanner?: BecomeSellerBanner
}

export type WidgetsResultType =
    | MostPopularProductsWidget
    | MostSoldProductsWidget
    | MostViewedProductsWidget
    | ProductCategoryWidget
    | AlwaysNeededInHome
    | FeaturedThisWeek
    | FirstFullBanners
    | LatestInChaharSough
    | HotProductTorToday
    | HotProductsOfTheWeek
    | ShopByBrandWidget
    | CarouselHeroSection
    | MostPopularCategories
    | BoldCategory
    | ServiceBanners
    | CarouselFaqSection
    | CarouselProductTrend
    | FiveBanners
    | SuperMarketBanners
    | DigitalProductBanners
    | FirstFourBanners
    | FirstThreeBanners
    | SecondThreeBanners
    | NewArrivalProducts
    | WinterChoices
    | CustomerFavorites
    | SecondFourCategoryBanners
    | FirstFourCategoryBanners
    | BlogPostBanner
    | BecomeSellerBanner

const apiUrl = process.env.NEXT_PUBLIC_API_URL

/** ISR: revalidate every 5 minutes. Tags allow on-demand revalidation via revalidateTag('widgets') or revalidateTag(`widgets-${locale}`). */
const WIDGETS_REVALIDATE_SECONDS = 5 * 60

const emptyWidgetsData: WidgetsDataType = {
    mostPopularProductsWidget: null,
    mostSoldProductsWidget: null,
    mostViewedProductsWidget: null,
    productCategoryWidget: null,
    alwaysNeededInHome: null,
    featuredThisWeek: null,
    firstFullBanners: null,
    latestInChaharSough: null,
    hotProductsOfTheWeek: null,
    hotProductTorToday: null,
    shopByBrand: null,
    carouselHeroSection: null,
    mostPopularCategories: null,
    boldCategory: null,
    serviceBanners: null,
    carouselFaqSection: null,
}

export default async function getWidgetsData({
    locale,
}: {
    locale?: Locale
}): Promise<WidgetsDataType> {
    const effectiveSortCityId = getCustomerCityIdFromServerCookies()
    const sortCityParam = effectiveSortCityId
        ? `?sortCityId=${encodeURIComponent(effectiveSortCityId)}`
        : ''
    try {
        const widgetsResponse: Response<WidgetsResultType[]> = await fetch(
            `${apiUrl}/v1/market/widgets/${sortCityParam}`,
            {
                headers: {
                    'Accept-Language': locale,
                },
                ...(effectiveSortCityId
                    ? { cache: 'no-store' }
                    : { next: { revalidate: WIDGETS_REVALIDATE_SECONDS } }),
            } as RequestInit
        ).then((r) => r?.json())

        const widgets = widgetsResponse?.result || []

        const mostSoldProductsWidget = widgets.find(
            (widget): widget is MostSoldProductsWidget =>
                widget?.typeName === 'most_sold_products'
        )

        const mostPopularProductsWidget = widgets.find(
            (widget): widget is MostPopularProductsWidget =>
                widget?.typeName === 'most_popular_products'
        )

        const mostViewedProductsWidget = widgets.find(
            (widget): widget is MostViewedProductsWidget =>
                widget?.typeName === 'most_viewed_products'
        )

        const productCategoryWidget = widgets.find(
            (widget): widget is ProductCategoryWidget =>
                widget?.typeName === 'product_categories'
        )
        const alwaysNeededInHome = widgets.find(
            (widget): widget is AlwaysNeededInHome =>
                widget?.typeName === 'always_needed_in_home'
        )
        const featuredThisWeek = widgets.find(
            (widget): widget is FeaturedThisWeek =>
                widget?.typeName === 'featured_this_week'
        )
        const firstFullBanners = widgets.find(
            (widget): widget is FirstFullBanners =>
                widget?.typeName === 'first_full_banners'
        )
        const latestInChaharSough = widgets.find(
            (widget): widget is LatestInChaharSough =>
                widget?.typeName === 'latest_in_chahar_sough' ||
                widget?.typeName === 'MAIN_DISCOUNTED_PRODUCTS'
        )
        const hotProductsOfTheWeek = widgets.find(
            (widget): widget is HotProductsOfTheWeek =>
                widget?.typeName === 'hot_products_of_the_week'
        )
        const hotProductTorToday = widgets.find(
            (widget): widget is HotProductTorToday =>
                widget?.typeName === 'hot_product_for_today'
        )
        const shopByBrand = widgets.find(
            (widget): widget is ShopByBrandItem =>
                widget?.typeName === 'shop_by_brand'
        )
        const blogPostBanner = widgets.find(
            (widget): widget is BlogPostBanner =>
                widget?.typeName === 'blog_post_banner'
        )
        const carouselHeroSection = widgets.find(
            (widget): widget is CarouselHeroSection =>
                widget?.typeName === 'carousel_hero_section'
        )
        const mostPopularCategories = widgets.find(
            (widget): widget is MostPopularCategories =>
                widget?.typeName === 'most_popular_categories'
        )
        const boldCategory = widgets.find(
            (widget): widget is BoldCategory =>
                widget?.typeName === 'bold_category'
        )
        const serviceBanners = widgets.find(
            (widget): widget is ServiceBanners =>
                widget?.typeName === 'service_banners'
        )
        const carouselFaqSection = widgets.find(
            (widget): widget is CarouselFaqSection =>
                widget?.typeName === 'carousel_faq_section'
        )
        const firstFourBanners = widgets.find(
            (widget): widget is FirstFourBanners =>
                widget?.typeName === 'first_four_sections_banners'
        )
        const firstThreeBanners = widgets.find(
            (widget): widget is FirstThreeBanners =>
                widget?.typeName === 'first_three_in_row_banners'
        )
        const secondThreeBanners = widgets.find(
            (widget): widget is SecondThreeBanners =>
                widget?.typeName === 'second_three_in_row_banners'
        )
        const superMarketBanners = widgets.find(
            (widget): widget is SuperMarketBanners =>
                widget?.typeName === 'supermarket_banners'
        )
        const digitalProductBanners = widgets.find(
            (widget): widget is DigitalProductBanners =>
                widget?.typeName === 'digital_products_banners'
        )
        const newArrivalProducts = widgets.find(
            (widget): widget is NewArrivalProducts =>
                widget?.typeName === 'new_arrival_products'
        )
        const customerFavorites = widgets.find(
            (widget): widget is CustomerFavorites =>
                widget?.typeName === 'customer_favorites'
        )
        const winterChoices = widgets.find(
            (widget): widget is WinterChoices =>
                widget?.typeName === 'winter_choices'
        )
        const fiveBanners = widgets.find(
            (widget): widget is FiveBanners =>
                widget?.typeName === 'five_sections_banners'
        )
        const secondFourCategoryBanners = widgets.find(
            (widget): widget is SecondFourCategoryBanners =>
                widget?.typeName === 'second_four_category_banners'
        )
        const firstFourCategoryBanners = widgets.find(
            (widget): widget is FirstFourCategoryBanners =>
                widget?.typeName === 'first_four_category_banners'
        )
        const becomeSellerBanner = widgets.find(
            (widget): widget is BecomeSellerBanner =>
                widget?.typeName === 'become_seller_banner'
        )

        return {
            mostPopularProductsWidget: mostPopularProductsWidget ?? null,
            mostSoldProductsWidget: mostSoldProductsWidget ?? null,
            mostViewedProductsWidget: mostViewedProductsWidget ?? null,
            productCategoryWidget: productCategoryWidget ?? null,
            alwaysNeededInHome: alwaysNeededInHome ?? null,
            featuredThisWeek: featuredThisWeek ?? null,
            firstFullBanners: firstFullBanners ?? null,
            latestInChaharSough: latestInChaharSough ?? null,
            hotProductsOfTheWeek: hotProductsOfTheWeek ?? null,
            hotProductTorToday: hotProductTorToday ?? null,
            shopByBrand: shopByBrand ?? null,
            carouselHeroSection: carouselHeroSection ?? null,
            mostPopularCategories: mostPopularCategories ?? null,
            boldCategory: boldCategory ?? null,
            serviceBanners: serviceBanners ?? null,
            carouselFaqSection: carouselFaqSection ?? null,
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
        }
    } catch (error) {
        console.error('[getWidgetsData] Failed to fetch widgets:', error)
        return emptyWidgetsData
    }
}
