'use client'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import { useTranslations } from 'next-intl'
import { type FC } from 'react'
import SelectTimes from '../selectTimes'
import useDir from '@/hooks/useDir'

interface DeliveryShippingProps {
    className?: string
}

const DeliveryShipping: FC<DeliveryShippingProps> = ({ className }) => {
    const t = useTranslations()
    const dir = useDir()
    const { partialAddInfo } = useCartActions()

    const { cart } = useCartActions()
    const disabled = cart?.address ? false : true
    const selected = cart?.shipmentMethodId ?? ''

    const handleSelect = (shipmentMethodId: string) => {
        if (!disabled) partialAddInfo({ shipmentMethodId })
    }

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
            {cart?.availableShipmentMethods?.map((shippingMethod) => (
                <div
                    key={shippingMethod?.id}
                    className={cn(
                        'flex w-full flex-col items-start justify-start',
                        disabled && 'opacity-50'
                    )}
                >
                    <div
                        onClick={() => handleSelect(shippingMethod.id)}
                        key={shippingMethod.id}
                        className={cn(
                            'flex w-full flex-row gap-3 rounded-2xl border border-[#D3E0E4] p-4',
                            !shippingMethod.active && 'text-[#ACC6CD]',
                            selected === shippingMethod.id &&
                                'border-2 border-[#3570DB]'
                        )}
                    >
                        <RadioGroupItem
                            disabled={!shippingMethod?.active}
                            value={shippingMethod?.id}
                            id={shippingMethod?.id}
                        />
                        <div className="flex flex-col justify-start gap-1">
                            <span
                                className={cn(
                                    'flex flex-row justify-start gap-2 text-sm font-medium',
                                    shippingMethod?.active && 'text-[#3E5D66]',
                                    selected === shippingMethod?.id &&
                                        'text-[#2A4BA3]'
                                )}
                            >
                                {shippingMethod?.title}
                                {/* <span
                                    className={cn(
                                        'font-normal',
                                        shippingMethod?.active &&
                                            'text-[#4b737e]',
                                        selected === shippingMethod.id &&
                                            'text-[#2B59C3]'
                                    )}
                                >
                                    {shippingMethod?.cost}
                                </span> */}
                            </span>
                            <span
                                className={cn(
                                    'text-sm font-normal',
                                    shippingMethod?.active && 'text-[#4B737E]',
                                    selected === shippingMethod?.id &&
                                        'text-[#2B59C3]'
                                )}
                            >
                                {shippingMethod?.description}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
            {selected && (
                <>
                    <SelectTimes className="my-4" />
                </>
            )}
        </RadioGroup>
    )
}
export default DeliveryShipping
