import { Button } from '@/components/ui/button'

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
            <ul className="flex flex-col gap-6">
                {attributes.map((item, index) => (
                    <li key={index}>
                        {item?.field.type === 'select' && (
                            <div className="mt-0 text-base">
                                <div className="flex items-center gap-1 text-lg text-black">
                                    <span className="font-medium text-grayscale-700">
                                        {item.field.name}:
                                    </span>
                                    <span className="inline-block min-w-10 font-bold text-grayscale-950">
                                        {/* selected value - not needed for noScript */}
                                    </span>
                                </div>
                                <div className="flex gap-3 px-1 py-5 lg:mt-3 lg:flex-wrap lg:p-0">
                                    {item.value?.map((option) => (
                                        <Button
                                            key={option.optionId}
                                            variant="outline"
                                            className="relative w-min rounded-lg border text-lg font-medium hover:border-primary-500"
                                        >
                                            {option.name}
                                        </Button>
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
