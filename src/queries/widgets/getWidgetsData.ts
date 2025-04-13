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
export type WidgetsDataType = {
    mostPopularProductsWidget: MostPopularProductsWidget
    mostSoldProductsWidget: MostSoldProductsWidget
    mostViewedProductsWidget: MostViewedProductsWidget
    productCategoryWidget: ProductCategoryWidget
}

export type WidgetsResultType =
    | MostPopularProductsWidget
    | MostSoldProductsWidget
    | MostViewedProductsWidget
    | ProductCategoryWidget

export default async function getWidgetsData({
    locale,
}: {
    locale?: string
}): Promise<WidgetsDataType> {
    const widgetsResponse: Response<WidgetsResultType[]> = await fetchWithAuth(
        '/market/widgets',
        {
            headers: locale ? { 'Accept-Language': locale } : {},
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

    if (
        !mostPopularProductsWidget ||
        !mostSoldProductsWidget ||
        !mostViewedProductsWidget ||
        !productCategoryWidget
    ) {
        throw new Error('Some widgets are missing in the response.')
    }

    return {
        mostPopularProductsWidget,
        mostSoldProductsWidget,
        mostViewedProductsWidget,
        productCategoryWidget,
    }
}
