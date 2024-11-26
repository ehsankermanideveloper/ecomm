import { getSession } from '@/utils/session'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { FormattedPrice, Response } from '../types'

export type FavoritesResultType = {
    id: string
    productInstance: {
        id: string
        title: string
        slug: string
        uniqueSlug: string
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
        }[]
    }
    product: {
        id: string
        name: string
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

export default async (): Promise<Response<FavoritesResultType[]>> => {
    const { accessToken } = await getSession()
    return (
        accessToken &&
        (await fetchWithAuth('/wishlists/items', {
            headers: {
                'Content-Type': 'application/json',
            },
        }).then((r) => r.json()))
    )
}
