import { FC } from 'react'
import { FieldsValueProduct } from '@/components/product/type'

interface FieldsAffectPriceProps {
    fieldItems: FieldsValueProduct[] | null | undefined
}

/**
 * FieldsAffectPrice - Displays field values that affect the price
 *
 * @param fieldItems - Array of field items to display
 */
const FieldsAffectPrice: FC<FieldsAffectPriceProps> = ({ fieldItems }) => {
    if (!fieldItems || fieldItems.length === 0) return null

    return (
        <div className="flex flex-wrap items-center gap-4">
            {fieldItems.map((field) => {
                const isColor = field.type === 'color'

                return (
                    <div key={field.id} className="flex items-center gap-1">
                        <span className="text-xs text-grayscale-700">
                            {field.field?.name}:
                        </span>
                        {isColor ? (
                            <div className="flex items-center gap-1">
                                <span
                                    className="inline-block h-4 w-4 rounded-full"
                                    style={{ backgroundColor: field.value }}
                                    title={field.option?.name}
                                />
                                <span
                                    className="text-xs text-grayscale-950"
                                    dir="ltr"
                                >
                                    {field.option?.name}
                                </span>
                            </div>
                        ) : (
                            <span
                                className="text-xs text-grayscale-950"
                                dir="ltr"
                            >
                                {field.value}
                            </span>
                        )}
                    </div>
                )
            })}
        </div>
    )
}

export default FieldsAffectPrice
