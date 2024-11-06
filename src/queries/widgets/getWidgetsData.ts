import api from '@/lib/api'
import { Price } from '../types'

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

export type WidgetsDataType = {
    mostPopularProductsWidget: {
        title: string
        typeName: string
        data: ProductTypeOnWidget[]
    }
    mostSoldProductsWidget: {
        title: string
        typeName: string
        data: ProductTypeOnWidget[]
    }
    mostViewedProductsWidget: {
        title: string
        typeName: string
        data: ProductTypeOnWidget[]
    }
}

export default async function getWidgetsData(): Promise<WidgetsDataType> {
    const widgetsResponse = await api('/market/widgets')

    const widgets = widgetsResponse?.result || []

    const mostSoldProductsWidget = widgets.find(
        (widget) => widget.typeName === 'most_sold_products'
    )

    const mostPopularProductsWidget = widgets.find(
        (widget) => widget.typeName === 'most_popular_products'
    )

    const mostViewedProductsWidget = widgets.find(
        (widget) => widget.typeName === 'most_viewed_products'
    )

    return {
        mostPopularProductsWidget,
        mostSoldProductsWidget,
        mostViewedProductsWidget,
    }
}
