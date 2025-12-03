interface FieldValue {
    id: string
    field: { name: string }
    type: string
    options: { name?: string; value?: string }[]
}

interface ShowPropertiesProps {
    fieldsValue: FieldValue[]
}

export default function ShowProperties({ fieldsValue }: ShowPropertiesProps) {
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
            <section className="flex w-full flex-row items-center justify-between">
                <span className="text-base font-bold text-grayscale-950">
                    ویژگی‌ها
                </span>
            </section>

            <ul className="grid w-full grid-cols-2 gap-4">
                {filteredFields
                    .slice(0, 4)
                    .map(({ id, field, type, options }) => (
                        <li
                            className="col-span-1 flex flex-col gap-2 rounded-lg bg-primary-50 px-4 py-2 capitalize"
                            key={`specification-item-${id}`}
                        >
                            <span className="text-sm font-normal text-grayscale-700 md:text-base">
                                {field?.name}
                            </span>
                            <span className="text-wrap text-sm font-semibold text-grayscale-950 md:text-base">
                                {(type === 'select' ||
                                    type === 'text' ||
                                    type === 'multi_select') &&
                                    options
                                        ?.map(
                                            (item) => item?.name ?? item?.value
                                        )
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
