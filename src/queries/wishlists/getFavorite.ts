import { Galleries } from '@/components/product/type'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { FormattedPrice, Response } from '../types'

export type FavoritesResultType = {
    id: string
    productInstance: {
        id: string
        title: string
        slug: string
        uniqueSlug: string
        gallery?: Galleries[]
        amount: number
        price: number
        formattedPrice: FormattedPrice
        store: {
            id: string
            name: string
            code: string
        }
        fieldsValue: {
            id: string
            fieldId: string
            optionId: string
            value: string
            type: string
            field: {
                name: string
                fieldName: string
                affectPrice: false
            }
            options?: { name: string; value: string }[]
        }[]
        review: {
            avg: 0
            count: 0
        }
    }
    product: {
        id: string
        name: string
        code:string
        modelName: string
        wishListItems: {
            id: string
            createdAt: string
            updatedAt: string
            deletedAt: string
            type: 'favorite'
            productInstanceSlug: string
            userId: string
            productId: string
            productInstanceId: string
            wishListId: string
        }[]
        galleries: {
            id: string
            file: {
                mimeType: 'image/jpeg'
                link: string
            }
        }[]
    }
}

const getFavorite = async ({
    size = 10,
    offset = 0,
}: {
    size?: number
    offset?: number
}): Promise<Response<FavoritesResultType[]>> => {
    return await fetchWithAuth(
        `/v1/wishlists/items?size=${size}&offset=${offset}`,
        {
            headers: {
                'Content-Type': 'application/json',
            },
        }
    ).then((r) => r.json())
}

export default getFavorite
