import { FormattedPrice } from '@/queries/types'

export type InstancesProps = {
    id: string
    title: string
    name: string
    slug: string
    uniqueSlug: string
    price: number
    formattedPrice: FormattedPrice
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
}
export type Galleries = {
    id: string
    priority?: number
    file: {
        id?: string
        mimeType: 'image/jpeg'
        link: string
        type: 'IMAGE' | 'VIDEO'
    }
}

export type Product = {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: null
    name: string
    nameSearch: string
    keywords: string
    sku: string | number | null
    modelName: string
    isSimpleProduct: boolean
    description: {
        html: string
    }
    status: number
    countInstances: number
    categoryId: string
    brandId: string
    authorId: string
    galleries: Galleries[]
    highlights: string[]
    category: {
        slug: string
        description: string
        name?: string
    }
    brand: {
        name: string
        title: string
        code: string
    }
}

export type SuggestedInstanceProps = {
    amount: number
    id: string
    title: string
    name: string
    slug: string
    uniqueSlug: string
    price: number
    formattedPrice: FormattedPrice
    currency?: string
    priceUpdatedAt: null
    gallery: Galleries[]
    template?: {
        id: string
        gallery: {
            id: string
            file: {
                id: string
                link: string
            }
        }[]
    }
    store: {
        name: string
        slug: string
        description: {
            html: string
        }
    }
    fieldsValue: {
        type: 'select' | 'color' | 'multi_select' | 'text'

        id: string
        fieldId: string

        field: {
            name: string
            fieldName: string
            affectPrice: boolean
        }
        options: [
            {
                name: string
                value: string
            },
        ]
    }[]
    isInFavoriteWishlist: boolean
}

export type AttributesProps = {
    index?: number
    fieldId: string
    optionId: string[]
    value: {
        optionId: string
        value: string
        name: string
    }[]
    field: {
        type: 'color' | 'select'
        name: string
        fieldName:
            | 'color-options'
            | 'size-options'
            | 'os-options'
            | 'status-options'
            | 'sizeGroup-options'
    }
}

export type ProductResult = {
    instances: InstancesProps[]
    product: Product
    suggestedInstance: SuggestedInstanceProps
    attributes: AttributesProps[]
}
