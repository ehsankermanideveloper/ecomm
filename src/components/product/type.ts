import { FormattedPrice } from "@/queries/types"

export type InstancesProps = {
    id: string
    title: string
    name: string
    slug: string
    uniqueSlug: string
    price: number
    formattedPrice:FormattedPrice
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

export type ProductProps = {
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
        name?: string
    }
    brand: {
        name: string
        title: string
        code: string
    }
}

export type SuggestedInstanceProps = {
    id: string
    title: string
    name: string
    slug: string
    uniqueSlug: string
    price: number
    formattedPrice:FormattedPrice
    currency?: string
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
        option: {
            name: string
        }
    }[]
    isInFavoriteWishlist: boolean
}

export type AttributesProps = {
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

export type Product = {
    success: boolean
    result: {
        instances: InstancesProps[]
        product: ProductProps
        suggestedInstance: SuggestedInstanceProps
        attributes: AttributesProps[]
    }
}
