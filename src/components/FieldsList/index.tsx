import ShowKeyValue from './ShowKeyValue'

export type FieldsType = {
    id: string
    fieldId: string
    optionId: string
    options?: {
        name: string
        value: string
    }[]
    value: string
    type: string
    field: {
        name: string
        fieldName: string
        affectPrice: true
    }
}

type Props = {
    fields?: FieldsType[]
}

export default function FieldsList({ fields }: Props) {
    return (
        <div className="flex max-w-[90%] flex-wrap items-center gap-x-6">
            {fields?.map((field) =>
                field?.options?.map((option) => (
                    <ShowKeyValue
                        key={option.name}
                        title={field.field.name + ':'}
                        value={
                            <>
                                {field.type === 'color' ? (
                                    <div
                                        className="aspect-square w-3 rounded-full"
                                        style={{
                                            backgroundColor: option.value,
                                        }}
                                    />
                                ) : (
                                    option.value
                                )}
                            </>
                        }
                    />
                ))
            )}
        </div>
    )
}
