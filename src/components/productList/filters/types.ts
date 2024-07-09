type Option = {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: string | null
    name: string
    value: string
    fieldId: string
    priority: number
    extra: {}
}

export type FilterItem = {
    id: string
    name: string
    type:
        | 'select'
        | 'buttonSelect'
        | 'list'
        | 'checkbox'
        | 'color'
        | 'text'
        | 'intNumber'
        | 'realNumber'
        | 'image'
        | 'radio'
        | 'customRange'
    affectPrice: boolean
    fieldName: string
    categoryId: string
    options: Option[]
    createdAt: string
}
