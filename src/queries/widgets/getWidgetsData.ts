import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { ProductPLP } from '../productList/getProductList'
import { Response } from '../types'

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
}

export enum WidgetItemDataImageDeviceEnum {
    DESKTOP = 'desktop',
    MOBILE = 'mobile',
    TABLET = 'tablet',
}

export interface WidgetsType {
    title?: string
    typeName?: string
    data?: ProductPLP[]
    viewAll?: {
        exist: boolean
        url: string
    }
}
export interface MostPopularProductsWidget extends WidgetsType {
    typeName?: 'most_popular_products'
}
export interface MostSoldProductsWidget extends WidgetsType {
    typeName?: 'most_sold_products'
}
export interface MostViewedProductsWidget extends WidgetsType {
    typeName?: 'most_viewed_products'
}
export interface ProductCategoryWidget extends WidgetsType {
    typeName?: 'product_categories'
}
export interface AlwaysNeededInHome extends WidgetsType {
    typeName?: 'always_needed_in_home'
}
export interface FeaturedThisWeek extends WidgetsType {
    typeName?: 'featured_this_week'
}
export interface FirstFullBanners extends WidgetsType {
    typeName?: 'first_full_banners'
}
export interface LatestInChaharSough extends WidgetsType {
    typeName?: 'latest_in_chahar_sough'
}
export interface HotProductTorToday extends WidgetsType {
    typeName?: 'hot_product_for_today'
}
export interface HotProductsOfTheWeek extends WidgetsType {
    typeName?: 'hot_products_of_the_week'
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

export default async function getWidgetsData({
    locale,
}: {
    locale?: string
}): Promise<WidgetsDataType> {
    const widgetsResponse: Response<WidgetsResultType[]> = await fetchWithAuth(
        '/v1/market/widgets',
        {
            // headers: locale ? { 'Accept-Language': locale } : {},
            next: { revalidate: 2 * 60 },
        }
    ).then((r) => r?.json())

    // const getData = async (locale: string): Promise<Response<WidgetsResultType>> =>
    //     await fetch(`${baseUrl}/market/widgets`, {
    //         headers: { 'Accept-Language': locale || defaultLocale || 'en' },
    //         next: { revalidate: 600 },
    //     }).then((r) => r?.json())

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
            widget?.typeName === 'latest_in_chahar_sough'
    )
     const hotProductsOfTheWeek = widgets.find(
        (widget): widget is HotProductsOfTheWeek =>
            widget?.typeName === 'hot_products_of_the_week'
    )
     const hotProductTorToday = widgets.find(
        (widget): widget is HotProductTorToday =>
            widget?.typeName === 'hot_product_for_today'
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
        hotProductsOfTheWeek:hotProductsOfTheWeek??null,
        hotProductTorToday:hotProductTorToday??null


    }
}
