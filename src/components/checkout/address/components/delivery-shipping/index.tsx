'use client'

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import { Truck } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FC, useCallback } from 'react'
import SelectTimes from '../selectTimes'
import useDir from '@/hooks/useDir'
import { CartData } from '@/redux/cart/cartSlice'

interface DeliveryShippingProps {
    className?: string
    onChangeValue?: (shipmentMethodId?: string) => void
    onChangeDay?: (scheduleDate?: string) => void
}

const DeliveryShipping: FC<DeliveryShippingProps> = ({
    className,
    onChangeValue,
    onChangeDay,
}) => {
    const t = useTranslations()
    const dir = useDir()

    const { partialAddInfo, cart } = useCartActions()

    const handleSelect = useCallback(
        (shipmentMethodId: string) => {
            if (cart?.address) {
                onChangeValue?.(shipmentMethodId)
                partialAddInfo?.({ shipmentMethodId })
            }
        },
        [cart?.address]
    )

    // useEffect(() => {
    //     if (cart?.shipmentMethodId && onChangeValue)
    //         onChangeValue?.(cart?.shipmentMethodId)
    // }, [onChangeValue])

    return (
        <>
            <RadioGroup
                value={cart?.shipmentMethodId as string}
                className={cn(
                    'flex w-full flex-col gap-5',
                    !cart?.address && 'opacity-65'
                )}
                onValueChange={handleSelect}
                disabled={!cart?.address}
                dir={dir}
            >
                {cart?.availableShipmentMethods?.map((method) => (
                    <div
                        key={method.id}
                        className={cn(
                            'flex w-full items-start gap-5',
                            !cart?.address && 'opacity-50'
                        )}
                    >
                        {/* show in desktop */}
                        <RadioGroupItem
                            disabled={!method.active}
                            value={method.id}
                            id={method.id}
                            className="mt-5 hidden lg:block"
                            aria-label={method.title}
                        />

                        <div
                            onClick={() => handleSelect(method.id)}
                            className="flex w-full cursor-pointer flex-col rounded-2xl border border-grayscale-200 p-4"
                        >
                            <div className="flex items-start gap-4 text-grayscale-950">
                                <Truck />
                                <div>
                                    <p className="text-sm font-semibold">
                                        {method.title}
                                    </p>
                                    <p className="text-sm">
                                        {method.description}
                                    </p>
                                </div>

                                {/* show in mobile */}
                                <RadioGroupItem
                                    disabled={!method.active}
                                    value={method.id}
                                    id={method.id}
                                    className="ms-auto lg:hidden"
                                    aria-label={method.title}
                                />
                            </div>

                            {cart?.shipmentMethodId === method.id && (
                                <SelectTimes
                                    className="mt-6"
                                    onChangeValue={onChangeDay}
                                />
                            )}
                        </div>
                    </div>
                ))}
            </RadioGroup>
        </>
    )
}

export default DeliveryShipping
