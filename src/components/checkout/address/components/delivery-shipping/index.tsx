'use client'

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import { useTranslations } from 'next-intl'
import { FC, useEffect } from 'react'
import SelectTimes from '../selectTimes'

interface DeliveryShippingProps {
    className?: string
    onChangeValue?: (shipmentMethodId?: string) => void
    onChangeDay?: (scheduleDateId: string) => void
}

const DeliveryShipping: FC<DeliveryShippingProps> = ({
    className,
    onChangeValue,
    onChangeDay,
}) => {
    const t = useTranslations()

    const dir = useDir()
    const { cart, partialAddInfo } = useCartActions()

    const disabled = !cart?.address
    const selected = cart?.shipmentMethodId as string

    const handleSelect = (shipmentMethodId: string) => {
        onChangeValue?.(shipmentMethodId)
        if (!disabled) partialAddInfo({ shipmentMethodId })
    }

    useEffect(() => {
        if (selected) onChangeValue?.(selected)
    }, [selected])

    return (
        <RadioGroup
            value={selected}
            className={cn(
                'flex w-full flex-col justify-start gap-5',
                disabled && 'opacity-65'
            )}
            onValueChange={handleSelect}
            dir={dir}
            disabled={disabled}
        >
            {cart?.availableShipmentMethods?.map(
                ({ id, title, description, active }) => (
                    <div
                        key={id}
                        className={cn(
                            'flex w-full flex-col items-start justify-start',
                            disabled && 'opacity-50'
                        )}
                    >
                        <div
                            onClick={() => handleSelect(id)}
                            className={cn(
                                'flex w-full flex-row gap-3 rounded-2xl border border-[#D3E0E4] p-4',
                                !active && 'text-[#ACC6CD]',
                                selected === id && 'border-2 border-[#3570DB]'
                            )}
                        >
                            <RadioGroupItem
                                disabled={!active}
                                value={id}
                                id={id}
                            />
                            <div className="flex flex-col justify-start gap-1">
                                <span
                                    className={cn(
                                        'flex flex-row justify-start gap-2 text-sm font-medium',
                                        active ? 'text-[#3E5D66]' : '',
                                        selected === id && 'text-[#2A4BA3]'
                                    )}
                                >
                                    {title}
                                </span>
                                <span
                                    className={cn(
                                        'text-sm font-normal',
                                        active ? 'text-[#4B737E]' : '',
                                        selected === id && 'text-[#2B59C3]'
                                    )}
                                >
                                    {description}
                                </span>
                            </div>
                        </div>
                    </div>
                )
            )}
            {selected && (
                <SelectTimes
                    className="my-4"
                    onChangeValue={(scheduleDateId) => {
                        if (scheduleDateId) onChangeDay?.(scheduleDateId)
                    }}
                />
            )}
        </RadioGroup>
    )
}

export default DeliveryShipping
