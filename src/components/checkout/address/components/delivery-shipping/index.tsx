'use client'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { useState, type FC } from 'react'
import SelectTimes from '../selectTimes'

interface DeliveryShippingProps {
    className?: string
}

const deliveryMethods = [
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
    const [selected, setSelected] = useState<string>('Chose-your-Shipping-Time')
    return (
        <RadioGroup
            value={selected}
            className="flex flex-col justify-start gap-3"
            onValueChange={setSelected}
        >
            {deliveryMethods.map((deliveryMethod) => (
                <div
                onClick={() => setSelected(deliveryMethod.id)}
                    key={deliveryMethod.id}
                    className={cn(
                        'flex flex-row justify-start gap-3 rounded-2xl border-[1px] border-[#D3E0E4] p-4',
                        !deliveryMethod.status && 'text-[#ACC6CD]',
                        selected === deliveryMethod.id &&
                            'border-[2px] border-[#3570DB]'
                    )}
                >
                    <RadioGroupItem
                        disabled={!deliveryMethod.status}
                        value={deliveryMethod.id}
                        id={deliveryMethod.id}
                    />
                    <div className="flex flex-col justify-start gap-1">
                        <span
                            className={cn(
                                'flex flex-row justify-start gap-2 text-sm font-medium',
                                deliveryMethod.status && 'text-[#3E5D66]',
                                selected === deliveryMethod.id &&
                                    'text-[#2A4BA3]'
                            )}
                        >
                            {deliveryMethod.title}{' '}
                            <span
                                className={cn(
                                    'font-normal',
                                    deliveryMethod.status && 'text-[#4b737e]',
                                    selected === deliveryMethod.id &&
                                        'text-[#2B59C3]'
                                )}
                            >
                                {deliveryMethod.price}
                            </span>
                        </span>
                        <span
                            className={cn(
                                'text-sm font-normal',
                                deliveryMethod.status && 'text-[#4B737E]',
                                selected === deliveryMethod.id &&
                                    'text-[#2B59C3]'
                            )}
                        >
                            {deliveryMethod.description}
                        </span>
                    </div>
                </div>
            ))}
            <SelectTimes />
        </RadioGroup>
    )
}
export default DeliveryShipping
function ueState(): [any, any] {
    throw new Error('Function not implemented.')
}
