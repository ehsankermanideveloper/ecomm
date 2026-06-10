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

    // Helper to render a single option entry
    const renderOption = (
        field: FieldsValueProduct,
        optionItem: { name?: string; value?: string }
    ) => {
        const isColor = field.type === 'color'
        const displayValue = optionItem?.value ?? optionItem?.name ?? ''
        const displayName = optionItem?.name ?? optionItem?.value ?? ''

        return (
            <div className="flex items-center gap-1" key={`${field.id}-${optionItem.value}-${optionItem.name}`}>
                <span className="text-xs text-grayscale-700">
                    {field.field?.name}:
                </span>
                {isColor ? (
                    <div className="flex items-center gap-1">
                        <span
                            className="inline-block h-4 w-4 rounded-full"
                            style={{ backgroundColor: displayValue }}
                            title={displayName}
                        />
                        <span className="text-xs text-grayscale-950" dir="ltr">
                            {displayName}
                        </span>
                    </div>
                ) : (
                    <span className="text-xs text-grayscale-950" dir="ltr">
                        {displayValue || displayName}
                    </span>
                )}
            </div>
        )
    }

    return (
        <div className="flex flex-wrap items-center gap-4">
            {fieldItems.map((field) => {
                // Case 1: Single option exists
                if (field.option) {
                    return renderOption(field, field.option)
                }

                // Case 2: Multiple options exist (array)
                if (field.options && field.options.length > 0) {
                    return (
                        <div key={field.id} className="flex flex-col gap-1">
                            {field.options.map((option, idx) =>
                                renderOption(field, option)
                            )}
                        </div>
                    )
                }

                // Fallback: if no option or options but field has value
                if (field.value) {
                    return renderOption(field, { name: field.value, value: field.value })
                }

                return null
            })}
        </div>
    )
}

export default FieldsAffectPrice