'use client'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { useState, type FC } from 'react'
import SelectTimes from '../selectTimes'
import { useSelector } from 'react-redux'
import { selectCart } from '@/redux/cart/cartSlice'
import { useCartActions } from '@/queries/cart/useCart'
import ShippingDetails from '../ShippingDetails'

interface DeliveryShippingProps {
    className?: string
}

const DeliveryShipping: FC<DeliveryShippingProps> = ({ className }) => {
    const { partialAddInfo } = useCartActions()

    const { cart: cartData } = useCartActions()

    const cart = cartData?.result
    const selected = cart?.shipmentMethodId ?? ''

    const handleSelect = (shipmentMethodId: string) =>
        partialAddInfo({ shipmentMethodId })

    return (
        <RadioGroup
            value={selected}
            className="flex w-full flex-col justify-start gap-5"
            onValueChange={handleSelect}
        >
            {cart?.availableShipmentMethods?.map((shippingMethod) => (
                <div className="flex w-full flex-col items-start justify-start">
                    <div
                        onClick={() => handleSelect(shippingMethod.id)}
                        key={shippingMethod.id}
                        className={cn(
                            'flex w-full flex-row justify-start gap-3 rounded-2xl border-[0.0625rem] border-[#D3E0E4] p-4',
                            !shippingMethod.active && 'text-[#ACC6CD]',
                            selected === shippingMethod.id &&
                                'border-[0.125rem] border-[#3570DB]'
                        )}
                    >
                        <RadioGroupItem
                            disabled={!shippingMethod.active}
                            value={shippingMethod.id}
                            id={shippingMethod.id}
                        />
                        <div className="flex flex-col justify-start gap-1">
                            <span
                                className={cn(
                                    'flex flex-row justify-start gap-2 text-sm font-medium',
                                    shippingMethod.active && 'text-[#3E5D66]',
                                    selected === shippingMethod.id &&
                                        'text-[#2A4BA3]'
                                )}
                            >
                                {shippingMethod.title}{' '}
                                <span
                                    className={cn(
                                        'font-normal',
                                        shippingMethod?.active &&
                                            'text-[#4b737e]',
                                        selected === shippingMethod.id &&
                                            'text-[#2B59C3]'
                                    )}
                                >
                                    {shippingMethod?.cost}
                                </span>
                            </span>
                            <span
                                className={cn(
                                    'text-sm font-normal',
                                    shippingMethod.active && 'text-[#4B737E]',
                                    selected === shippingMethod.id &&
                                        'text-[#2B59C3]'
                                )}
                            >
                                {shippingMethod.description}
                            </span>
                        </div>
                    </div>
                    {selected === shippingMethod.id && (
                        <>
                            {/* <ShippingDetails /> */}
                            <SelectTimes  className='my-4' />
                        </>
                    )}
                </div>
            ))}
        </RadioGroup>
    )
}
export default DeliveryShipping
