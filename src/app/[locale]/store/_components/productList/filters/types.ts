type Option = {
    id: string
    name: string
    value: string
    extra?: {}
}

export enum FilterType {
    select = 'select',
    buttonSelect = 'buttonSelect',
    list = 'list',
    checkbox = 'checkbox',
    color = 'color',
    text = 'text',
    intNumber = 'intNumber',
    realNumber = 'realNumber',
    image = 'image',
    radio = 'radio',
    customRange = 'customRange',
}

export type FilterItem = {
    id: string
    name: string
    type: FilterType
    affectPrice: boolean
    fieldName: string
    categoryId: string
    options: Option[]
    createdAt: string
}

export type Attribute = {
    id: string
    name: string
    fieldName: string
    type: FilterType
    options: Option[]
}
export type Brand = {
    id: string
    name: string
    title: string
    description: string
    value: string
}
export type City = {
    id: string
    name: string
}
type Price = {
    value: number
    currency: {
        name: string
        symbol: string
    }
}
export type PriceRange = { max: Price; min: Price }

export type Filters = {
    attributes: Attribute[]
    brands: Brand[]
    priceRange: PriceRange
    cities: City[]
}
