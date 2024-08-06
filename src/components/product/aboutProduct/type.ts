type Specification = {
    id: string
    fieldId: string
    optionId: string
    value: string
    type: string
    field: {
        name: string
        fieldName: string
        affectPrice: boolean
    }
}

export type AboutProduct = {
    description: string
    specification: Specification[]
}
