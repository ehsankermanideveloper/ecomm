import { FormattedPrice } from '@/queries/types'

export type FieldsValueProduct = {
    type: 'select' | 'color' | 'multi_select' | 'text'
    id: string
    fieldId: string
    value?: string
    field: {
        name: string
        fieldName: string
        affectPrice: boolean
    }
    options: {
        name: string
        value: string
    }[]
    option: {
        name: string
        value: string
    }
}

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
    fieldsValue: FieldsValueProduct[]
    isInFavoriteWishlist: boolean
}
export type Galleries = {
    id: string
    priority?: number
    file: {
        id?: string
        mimeType: string
        link: string
        type?: 'IMAGE' | 'VIDEO'
        altText?: null | string
    }
}

export type Product = {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: null
    name: string
    code: string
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
    formattedPrice: FormattedPrice
    brandId: string
    authorId: string
    galleries: Galleries[]
    highlights: string[]
    category: {
        id: string
        name: string
        slug: string
        productTitlePattern: string
        description: string
        hierarchyCategories: {
            id: string
            name: string
            slug: string
            description: string
            type: string
            priority: number
            parentId: string | null
            image: {
                id: string
                link: string
            }
            icon: {
                id: string
                link: string
            }
        }[]
    }
    brand: {
        slug: string
        name: string
        title: string
        code: string
    }
    metaTitle: null | string
    metaDescription: null | string
    seoKeywords: null | string
    seoCanonicalTag: null | string
    seoIndex: boolean
    seoFollow: boolean
    videoEmbedCode: null | string
}

export type SuggestedInstanceProps = {
    amount: number
    id: string
    title: string
    name: string
    code: string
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
        id: string
        name: string
        slug: string
        description: {
            html: string
        }
        storeSalesCount: number
        storeActiveProducts: number
        storeActiveProductsInstances:number
        address: {
            isActive: boolean
            id: string
            city: {
                id: string
                name: string
            }
            state: {
                isActive: boolean
                id: string
                name: string
            }
            country: {
                id: string
                name: string
            }
        }
    }
    fieldsValue: FieldsValueProduct[]
    isInFavoriteWishlist: boolean
    sku: string | null
    productIdentifier: string | null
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
