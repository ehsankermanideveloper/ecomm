'use client'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { AvailablePaymentMethod } from '@/redux/cart/cartSlice'
import { useEffect, useState, type FC } from 'react'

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
    const [selected, setSelected] = useState<string>(null)

    useEffect(() => {
        if (onSelect && selected) onSelect(selected)
    }, [selected])
    useEffect(() => {
        if (selectedPaymentMethodId !== selected)
            setSelected(selectedPaymentMethodId)
    }, [selectedPaymentMethodId])

    return (
        <RadioGroup
            value={selected}
            className="flex flex-col justify-start gap-3"
            onValueChange={setSelected}
        >
            {availablePaymentMethods.map((payment) => (
                <div
                    onClick={() => payment.active && setSelected(payment?.id)}
                    key={payment?.id}
                    className={cn(
                        'flex flex-row justify-start gap-3 rounded-2xl border-[1px] border-[#D3E0E4] p-4',
                        !payment?.active && 'text-[#ACC6CD]',
                        selected === payment?.id &&
                            'border-[2px] border-[#3570DB]'
                    )}
                >
                    <RadioGroupItem
                        disabled={!payment?.active}
                        value={payment?.id}
                        id={payment?.id}
                    />
                    <div className="flex flex-col justify-start gap-1">
                        <span
                            className={cn(
                                'flex flex-row justify-start gap-2 text-sm font-medium',
                                payment?.active && 'text-[#3E5D66]',
                                selected === payment?.id && 'text-[#2A4BA3]'
                            )}
                        >
                            {payment?.name}{' '}
                        </span>
                        <span
                            className={cn(
                                'text-sm font-normal',
                                payment?.active && 'text-[#4B737E]',
                                selected === payment?.id && 'text-[#2B59C3]'
                            )}
                        >
                            {payment?.description}
                        </span>
                    </div>
                </div>
            ))}
        </RadioGroup>
    )
}
export default SelectPayment
