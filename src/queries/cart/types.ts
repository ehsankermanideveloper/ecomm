import { FieldsValueProduct } from '@/components/product/type'
import { FormattedPrice } from '../types'

export type CartProductProps = {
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
            fieldsValue: FieldsValueProduct[]
            store: {
                id: string
                name: string
                code: string
            }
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
