interface FieldValue {
    id: string
    field: { name: string }
    type: string
    options: { name?: string; value?: string }[]
}

interface SpecificationsProps {
    fieldsValue: FieldValue[]
}

export default function Specifications({ fieldsValue }: SpecificationsProps) {
    if (!fieldsValue || fieldsValue.length === 0) return null

    const filteredFields = fieldsValue.filter(
        (item) =>
            item?.options?.filter(
                (option) =>
                    ['ندارد', 'خیر'].includes(option?.name?.trim() || '') ||
                    ['ندارد', 'خیر'].includes(option?.value?.trim() || '')
            ).length === 0
    )

    if (filteredFields.length === 0) return null

    return (
        <div className="flex flex-col gap-3">
            <span className="text-base font-bold text-grayscale-950 lg:text-lg">
                ویژگی‌ها
            </span>
            <ul className="flex w-full flex-col gap-3 text-wrap">
                {filteredFields.map(({ id, field, type, options }) => (
                    <li
                        className="flex items-center gap-2 capitalize"
                        key={`specification-item-${id}`}
                    >
                        <span className="w-56 min-w-56 text-sm font-normal text-grayscale-700 md:text-base">
                            {field?.name}:
                        </span>
                        <span className="text-wrap text-sm font-semibold text-grayscale-950 md:text-base">
                            {(type === 'select' ||
                                type === 'text' ||
                                type === 'multi_select') &&
                                options
                                    ?.map((item) => item?.name ?? item?.value)
                                    .join(', ')}
                        </span>
                        {type === 'color' &&
                            options?.map((item) => (
                                <div
                                    key={item?.name}
                                    className="size-4 rounded-full md:size-5"
                                    style={{
                                        backgroundColor: item?.value,
                                    }}
                                />
                            ))}
                    </li>
                ))}
            </ul>
        </div>
    )
}
