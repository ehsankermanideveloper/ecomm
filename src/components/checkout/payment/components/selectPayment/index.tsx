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
            {availablePaymentMethods.map((payment) => (
                <div
                    // onClick={(e) => {
                    //     e.preventDefault()
                    //     payment.active && onSelect(payment?.id)
                    // }}
                    key={payment?.id}
                    className={cn(
                        'flex flex-row justify-start gap-3 rounded-2xl border-[0.0625rem] border-[#D3E0E4] p-4',
                        !payment?.active && 'text-[#ACC6CD]',
                        selectedPaymentMethodId === payment?.id &&
                            'border-[0.125rem] border-[#3570DB]'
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
                                selectedPaymentMethodId === payment?.id &&
                                    'text-[#2A4BA3]'
                            )}
                        >
                            {payment?.name}{' '}
                        </span>
                        <span
                            className={cn(
                                'text-sm font-normal',
                                payment?.active && 'text-[#4B737E]',
                                selectedPaymentMethodId === payment?.id &&
                                    'text-[#2B59C3]'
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
