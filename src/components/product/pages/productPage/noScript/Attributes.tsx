interface AttributeValue {
    optionId: string
    name: string
    value?: string
}

interface Attribute {
    field: {
        type: string
        name: string
    }
    value?: AttributeValue[]
}

interface AttributesProps {
    attributes: Attribute[]
}

export default function Attributes({ attributes }: AttributesProps) {
    if (!attributes || attributes.length === 0) return null

    return (
        <>
            <ul className="flex flex-col gap-3">
                {attributes.map((item, index) => (
                    <li key={index}>
                        {item?.field.type === 'select' && (
                            <div className="flex flex-col gap-1">
                                <span className="text-lg font-medium text-grayscale-700">
                                    {item.field.name}:
                                </span>
                                <div className="flex gap-3 px-1 py-5 lg:mt-3 lg:flex-wrap lg:p-0">
                                    {item.value?.map((option) => (
                                        <button
                                            key={option.optionId}
                                            className="relative w-min whitespace-nowrap rounded-lg border border-grayscale-300 px-3 py-2 text-lg font-medium hover:border-primary-500"
                                        >
                                            {option.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {item?.field.type === 'color' && (
                            <div className="flex flex-col gap-1">
                                <span className="text-lg font-normal text-grayscale-700">
                                    {item.field.name}:
                                </span>
                                <div className="mt-3 flex flex-wrap gap-3">
                                    {item.value?.map((option) => (
                                        <div
                                            key={option.optionId}
                                            className="relative flex items-center justify-center rounded-xl border border-grayscale-200 bg-base-white p-2"
                                        >
                                            <div
                                                className="h-10 w-10 rounded-full shadow-xs"
                                                style={{
                                                    backgroundColor:
                                                        option.value,
                                                }}
                                                title={option.name}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
            <hr className="border-gray-200" />
        </>
    )
}
