'use client'

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import { useTranslations } from 'next-intl'
import { FC, useEffect } from 'react'
import SelectTimes from '../selectTimes'
import { Truck } from 'iconsax-react'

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
                ({ id, title, description, active }) => {
                    return (
                        <div
                            key={id}
                            className={cn(
                                'flex w-full items-start justify-start gap-5',
                                disabled && 'opacity-50'
                            )}
                        >
                            <RadioGroupItem
                                disabled={!active}
                                value={id}
                                id={id}
                                className="mt-5"
                            />

                            <div
                                onClick={() => handleSelect(id)}
                                className="flex w-full flex-col rounded-2xl border border-grayscale-200 p-4"
                            >
                                <div className="flex items-start gap-4 text-grayscale-950">
                                    <Truck />
                                    <div>
                                        <p className="flex flex-row justify-start gap-2 text-sm font-semibold">
                                            {title}
                                        </p>
                                        <p className="text-sm font-normal">
                                            {description}
                                        </p>
                                    </div>
                                </div>

                                {selected && (
                                    <>
                                        <div className="relative mt-6 flex h-0.5 w-full items-center bg-grayscale-200">
                                            <p className="absolute start-0 top-0 z-10 -translate-y-1/2 bg-white pe-4 text-sm text-grayscale-700">
                                                Select your delivery date
                                            </p>
                                        </div>
                                        <SelectTimes
                                            className="mt-6"
                                            onChangeValue={(scheduleDateId) => {
                                                if (scheduleDateId)
                                                    onChangeDay?.(
                                                        scheduleDateId
                                                    )
                                            }}
                                        />
                                    </>
                                )}
                            </div>
                        </div>
                    )
                }
            )}
        </RadioGroup>
    )
}

export default DeliveryShipping
