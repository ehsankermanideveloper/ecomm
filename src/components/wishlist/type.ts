import { FormattedPrice } from '@/queries/types'
import { FieldsValueProduct } from '../product/type'

export type WishlistHeaderProps = {
    success: boolean
    result: {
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
            fieldsValue: FieldsValueProduct[]
        }

        product: {
            id: string
            name: string
            modelName: string
            galleries: [
                {
                    id: string
                    file: {
                        mimeType: 'image/jpeg'
                        link: string
                    }
                },
            ]
        }
    }[]
    pagination: { total: number; currentPage: number }
}
