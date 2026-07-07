import { FieldsValueProduct, Galleries } from '@/components/product/type'
import { Locale } from '@/i18n/routing'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'

export interface IStoreProducts {
    productId: string
    categoryId: string
    brandId: string
    storeId: string
    title: string
    name: string
    slug: string
    uniqueSlug: string
    amount: number
    stockQty: number
    stockStatus: string
    price: number
    priceUpdatedAt: string
    keywords: string
    instanceKey: string
    sku: string
    sellerSku: string
    description: { html: string }
    status: number
    salesCount: number
    currencyId: string
    templateId: string
    priceOrigin: number
    productIdentifierCode: string
    productIdentifierType: string
}

export interface IStoreAbout {
    id: string
    name: string
    slug: string
    description: { html: string }
    code: string
    address: {
        isActive: boolean
        id: string
        city: {
            name: string
        }
    }
    storeLogoFile?: {
        link: string
    }
    banners: {
        images: {
            file: {
                link: string
                altText: string
                mimeType: 'image/png'
            }
            href: string
            lang: string
            device: string
            caption: string
        }[]
        priority: number
    }[]
    registeredAt: string
    storeSalesCount: number
    storeActiveProducts: number
    storeActiveProductsInstances:number
}

export interface IRating {
    avg: number
    total: number
    ratings: {
        rate: number
        count: number
        percent: number
    }[]
}

export interface IReviews {
    id: string
    title: string
    content: string
    rating: string
    likeCount: number
    dislikeCount: number
    userReaction: null | 'like' | 'dislike'
    user: {
        firstName: string
        lastName: string
    }
    createdAt: string
    product: {
        id: string
        name: string
        modelName: string
        galleries: Galleries[]
    }
    productInstance: {
        id: string
        name: string
        title: string
        slug: string
        uniqueSlug: string
        fieldsValue: FieldsValueProduct[]
    }
}

interface IStoreProductsProps {
    storeId?: string
    offset?: number
    size?: number
    search?: string
    locale: Locale
}

export const storeProducts = async ({
    storeId,
    offset = 0,
    size = 10,
    search,
    locale,
}: IStoreProductsProps): Promise<Response<ResultPLP>> =>
    await fetchWithAuth(
        `/v1/search/global?storeId=${storeId}&offset=${offset}&size=${size}${search ? '&' + search : ''}`,
        {},
        locale
    ).then((r) => r.json())

export const storeAbout = async ({
    locale,
    storeSlug,
}: {
    storeSlug?: string
    locale?: Locale
}): Promise<Response<IStoreAbout>> =>
    await fetchWithAuth(`/v1/stores/${storeSlug}/about`, {}, locale).then((r) =>
        r.json()
    )

export const storeRating = async ({
    locale,
    storeSlug,
}: {
    storeSlug?: string
    locale?: Locale
}): Promise<Response<IRating>> =>
    await fetchWithAuth(
        `/v1/reviews/rating/by-store/${storeSlug}`,
        {},
        locale
    ).then((r) => r.json())

export const storeReviews = async ({
    storeSlug,
    sort = '50',
    locale,
}: {
    storeSlug?: string
    sort?: string
    locale?: Locale
}): Promise<Response<IReviews[]>> => {
    return await fetchWithAuth(
        `/v1/reviews/by-store/${storeSlug}${sort ? `?sort=${sort}` : ''}`,
        {},
        locale
    ).then((r) => r.json())
}
