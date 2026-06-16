import { FC } from 'react'

import { FieldsValueProduct } from '@/components/product/type'

interface IProps {
    specification: FieldsValueProduct
}

const SpecificationItem: FC<IProps> = ({ specification }) => {
    return (
        <tr className="flex items-center gap-2 border-none capitalize">
            <td className="w-56 min-w-56 border-none text-sm font-normal text-grayscale-700 md:text-base">
                {specification.field?.name}:
            </td>

            {(specification.type === 'select' ||
                specification.type === 'text' ||
                specification.type === 'multi_select') && (
                <td className="text-wrap border-none text-sm font-semibold text-grayscale-950 md:text-base">
                    {specification.options
                        ?.map((item) => item?.name ?? item?.value)
                        .join(', ')}
                </td>
            )}

            {specification.type === 'color' &&
                specification.options?.map((item) => (
                    <td
                        className="flex items-center gap-2 border-none"
                        key={item?.name}
                    >
                        <span className="text-sm text-gray-950">
                            {item?.name}
                        </span>
                        <div
                            className="size-4 rounded-full md:size-5"
                            style={{
                                backgroundColor: item?.value,
                            }}
                        />
                    </td>
                ))}
        </tr>
    )
}

export default SpecificationItem
