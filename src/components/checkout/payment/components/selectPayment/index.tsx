'use client'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { useState, type FC } from 'react'

interface SelectPaymentProps {}

const SelectPayment: FC<SelectPaymentProps> = ({}) => {
    const [selected, setSelected] = useState<string>('6868782')
    const paymentList = [
        {
            id: '123111',
            name: 'Online Payment',
            description: 'Start Shipping after 4 Day',
            status: true,
        },
        {
            id: '6868782',
            name: 'Cash on Delivery',
            description: 'Just for Afghanistan and UAE',
            status: true,
        },
        {
            id: '6868783',
            name: 'Payment E-Comme Plus',
            description: 'Buy now, Pay later',
            status: false,
        },

        {
            id: '6868784',
            name: 'Digital Wallet',
            description: 'Payment with Digital Wallet',
            status: false,
        },
    ]

    return (
        <RadioGroup
            value={selected}
            className="flex flex-col justify-start gap-3"
            onValueChange={setSelected}
        >
            {paymentList.map((payment) => (
                <div
                onClick={() => setSelected(payment.id)}
                    key={payment.id}
                    className={cn(
                        'flex flex-row justify-start gap-3 rounded-2xl border-[1px] border-[#D3E0E4] p-4',
                        !payment.status && 'text-[#ACC6CD]',
                        selected === payment.id &&
                            'border-[2px] border-[#3570DB]'
                    )}
                >
                    <RadioGroupItem
                        disabled={!payment.status}
                        value={payment.id}
                        id={payment.id}
                    />
                    <div className="flex flex-col justify-start gap-1">
                        <span
                            className={cn(
                                'flex flex-row justify-start gap-2 text-sm font-medium',
                                payment.status && 'text-[#3E5D66]',
                                selected === payment.id && 'text-[#2A4BA3]'
                            )}
                        >
                            {payment.name}{' '}
                        </span>
                        <span
                            className={cn(
                                'text-sm font-normal',
                                payment.status && 'text-[#4B737E]',
                                selected === payment.id && 'text-[#2B59C3]'
                            )}
                        >
                            {payment.description}
                        </span>
                    </div>
                </div>
            ))}
        </RadioGroup>
    )
}
export default SelectPayment
