export type Product = {
    success: boolean
    result: {
        instances: {
            id: string
            title: string
            name: string
            slug: string
            uniqueSlug: string
            price: number
            priceUpdatedAt: null
            store: {
                name: string
                slug: string
                description: {
                    html: string
                }
            }
            fieldsValue: {
                id: string
                fieldId: string
                optionId: string
                value: string
                type: 'select' | 'color' | 'size'
                field: {
                    name: string
                    fieldName: string
                    affectPrice: boolean
                }
            }[]
            isInFavoriteWishlist: boolean
        }[]
        product: {
            id: string
            createdAt: string
            updatedAt: string
            deletedAt: null
            name: string
            nameSearch: string
            keywords: string
            modelName: string
            description: {
                html: string
            }
            status: number
            countInstances: number
            categoryId: string
            brandId: string
            authorId: string
            galleries: {
                id: string
                priority: number
                file: {
                    mimeType: 'image/jpeg'
                    link: string
                    type: 'IMAGE' | 'VIDEO'
                }
            }[]
            category: {
                slug: string
                description: string
            }
            brand: {
                name: string
                title: string
                code: string
            }
        }
        suggestedInstance: {
            id: string
            title: string
            name: string
            slug: string
            uniqueSlug: string
            price: number
            priceUpdatedAt: null
            store: {
                name: string
                slug: string
                description: {
                    html: string
                }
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
            isInFavoriteWishlist: boolean
        }
        attributes: {
            fieldId: string
            optionId: string[]
            value: string[]
            field: {
                name: string
                fieldName:
                    | 'color-options'
                    | 'size-options'
                    | 'os-options'
                    | 'status-options'
                    | 'sizeGroup-options'
            }
        }[]
    }
}
