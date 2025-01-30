import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Price, Response } from '../types'

export type ProductTypeOnWidget = {
    title: string
    productId: string
    slug: string
    instanceCount: string
    salesCount: string
    colorOptions: string[]
    gallery: [
        {
            url: string
            fileId: string
        },
    ]
    viewsCount: string
    review: {
        avg: number
        count: number
    }
    formattedPrice: {
        min: Price | null
        max: Price | null
        fixed: Price | null
    }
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

type MostPopularProductsWidget = {
    title: string
    typeName: 'most_popular_products'
    data: ProductTypeOnWidget[]
}
type MostSoldProductsWidget = {
    title: string
    typeName: 'most_sold_products'
    data: ProductTypeOnWidget[]
}
type MostViewedProductsWidget = {
    title: string
    typeName: 'most_viewed_products'
    data: ProductTypeOnWidget[]
}
type ProductCategoryWidget = {
    title: string
    typeName: 'product_categories'
    data: MainCategory[]
}
export type WidgetsDataType = {
    mostPopularProductsWidget: MostPopularProductsWidget
    mostSoldProductsWidget: MostSoldProductsWidget
    mostViewedProductsWidget: MostViewedProductsWidget
    productCategoryWidget: ProductCategoryWidget
}

export type WidgetsResultType = (
    | MostPopularProductsWidget
    | MostSoldProductsWidget
    | MostViewedProductsWidget
    | ProductCategoryWidget
)[]

export default async function getWidgetsData(): Promise<WidgetsDataType> {
    const widgetsResponse: Response<WidgetsResultType> = await fetchWithAuth(
        '/market/widgets',
        {
            next: { revalidate: 60*60*1000 },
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
