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
                type: 'select' | 'color'
                field: {
                    name: string
                    fieldName: string
                    affectPrice: boolean
                }
            }[]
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
