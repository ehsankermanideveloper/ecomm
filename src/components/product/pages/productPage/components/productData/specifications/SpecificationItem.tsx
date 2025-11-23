import { FC } from 'react'

import { FieldsValueProduct } from '@/components/product/type'

interface IProps {
    specification: FieldsValueProduct
}

const SpecificationItem: FC<IProps> = ({ specification }) => {
    return (
        <li className="flex items-center gap-2 capitalize">
            <span className="w-56 min-w-56 text-sm font-normal text-grayscale-700 md:text-base">
                {specification.field?.name}:
            </span>

            <span className="text-wrap text-sm font-semibold text-grayscale-950 md:text-base">
                {(specification.type === 'select' ||
                    specification.type === 'text' ||
                    specification.type === 'multi_select') &&
                    specification.options
                        ?.map((item) => item?.name ?? item?.value)
                        .join(', ')}
            </span>

            {specification.type === 'color' &&
                specification.options?.map((item) => (
                    <div
                        key={item?.name}
                        className="size-4 rounded-full md:size-5"
                        style={{
                            backgroundColor: item?.value,
                        }}
                    />
                ))}
        </li>
    )
}

export default SpecificationItem
