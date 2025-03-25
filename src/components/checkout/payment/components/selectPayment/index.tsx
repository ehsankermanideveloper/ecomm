'use client'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { AvailablePaymentMethod } from '@/redux/cart/cartSlice'
import { type FC } from 'react'

interface SelectPaymentProps {
    availablePaymentMethods?: AvailablePaymentMethod[]
    onSelect?: (id: AvailablePaymentMethod['id']) => void
    selectedPaymentMethodId?: string
}

const SelectPayment: FC<SelectPaymentProps> = ({
    availablePaymentMethods = [],
    onSelect,
    selectedPaymentMethodId,
}) => {
    const dir = useDir()
    return (
        <RadioGroup
            value={selectedPaymentMethodId}
            className="flex flex-col justify-start gap-3"
            onValueChange={(e) => {
                if (onSelect) {
                    onSelect(e)
                }
            }}
            dir={dir}
        >
            {availablePaymentMethods?.map((payment) => {
                // const isCurrent = selectedPaymentMethodId === payment?.id
                return (
                    <div className="flex gap-4" key={payment?.id}>
                        <RadioGroupItem
                            disabled={!payment?.active}
                            value={payment?.id}
                            id={payment?.id}
                            className="mt-4"
                        />

                        <label
                            htmlFor={payment?.id}
                            className="flex flex-1 cursor-pointer flex-row justify-start gap-3 rounded-2xl border border-grayscale-200 p-4"
                        >
                            <div className="flex flex-col justify-start gap-1 text-grayscale-950">
                                <p className="flex flex-row justify-start gap-2 text-sm font-semibold">
                                    {payment?.name}
                                </p>
                                <span className="text-xs font-medium text-grayscale-700">
                                    {payment?.description}
                                </span>
                            </div>
                        </label>
                    </div>
                )
            })}
        </RadioGroup>
    )
}
export default SelectPayment
