'use client'

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { PartialDataType, useCartActions } from '@/queries/cart/useCart'
import { Truck } from 'iconsax-react'
import { FC, useCallback } from 'react'
import SelectTimes from '../selectTimes'
import useLoading from '@/hooks/useLoading'
import { CartData } from '@/redux/cart/cartSlice'
import { UseMutateAsyncFunction } from '@tanstack/react-query'
import { Response } from '@/queries/types'

interface DeliveryShippingProps {
    className?: string
    cart: CartData
    partialAddInfo: UseMutateAsyncFunction<
        Response<null>,
        any,
        PartialDataType,
        unknown
    >
}

const DeliveryShipping: FC<DeliveryShippingProps> = ({
    className,
    cart,
    partialAddInfo,
}) => {
    const dir = useDir()
    const { setLoading } = useLoading()

    const handleSelect = useCallback(
        (shipmentMethodId: string) => {
            if (cart?.address) {
                setLoading(true)
                partialAddInfo?.({ shipmentMethodId }).then((res) => {
                    if (res.success) setLoading(false)
                })
            }
        },
        [cart?.address]
    )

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
                {cart?.availableShipmentMethods?.map((method, index) => (
                    <label
                        htmlFor={method.id}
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

                        <div className="flex w-full cursor-pointer flex-col rounded-2xl border border-grayscale-200 p-4">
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
                                    cart={cart as CartData}
                                    partialAddInfo={partialAddInfo}
                                />
                            )}
                        </div>
                    </label>
                ))}
            </RadioGroup>
        </>
    )
}

export default DeliveryShipping
