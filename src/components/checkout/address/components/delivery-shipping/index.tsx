'use client'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { useState, type FC } from 'react'
import SelectTimes from '../selectTimes'
import { useSelector } from 'react-redux'
import { selectCart } from '@/redux/cart/cartSlice'
import { useCartActions } from '@/queries/cart/useCart'

interface DeliveryShippingProps {
    className?: string
}

const shippingMethods = [
    {
        id: 'Standard-Delivery',
        title: 'Standard Delivery',
        description: 'Start Shipping after 4 Day',
        price: '$4.99',
        status: true,
    },
    {
        id: 'E-Comme Fastest Delivery',
        title: 'E-Comme Fastest Delivery',
        description: 'Start Shipping Tomorrow',
        price: '$10.99',
        status: true,
    },
    {
        id: 'Free Delivery',
        title: 'Free Delivery',
        description: 'Receive by Wednesday, July 15',
        price: 'Free',
        status: true,
    },
    {
        id: 'Delivery-as-Gift',
        title: 'Delivery as Gift',
        description: 'Start shipping after 3 Day',
        price: '10.99',
        status: false,
    },
    {
        id: 'Chose-your-Shipping-Time',
        title: 'Chose your Shipping Time',
        description: 'Start shipping after 3 Day',
        price: '$7.99',
        status: true,
    },
]

const DeliveryShipping: FC<DeliveryShippingProps> = ({ className }) => {
    const { partialAddInfo } = useCartActions()

    const { cart, error, isLoading } = useSelector(selectCart)

    const selected = cart?.shipmentMethodId ?? ''

    const handleSelect = (shipmentMethodId: string) =>
        partialAddInfo({ shipmentMethodId })

    return (
        <RadioGroup
            value={selected}
            className="flex flex-col justify-start gap-3"
            onValueChange={handleSelect}
        >
            {cart.availableShipmentMethods.map((shippingMethod) => (
                <div
                    onClick={() => handleSelect(shippingMethod.id)}
                    key={shippingMethod.id}
                    className={cn(
                        'flex flex-row justify-start gap-3 rounded-2xl border-[0.0625rem] border-[#D3E0E4] p-4',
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
                                    shippingMethod?.active && 'text-[#4b737e]',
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
            ))}
            <SelectTimes />
        </RadioGroup>
    )
}
export default DeliveryShipping
