'use client'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { useState, type FC } from 'react'
import { Affirm, Bitcoin, CreditCard, Klarna, PayPal } from '../svg/card'
import Image from 'next/image'

interface SelectCardProps {
    className?: string
}

const SelectCard: FC<SelectCardProps> = ({}) => {
    const [selected, setSelected] = useState<string>('')

    const cardsData = [
        { id: '123133', name: 'CreditCard', pic: CreditCard, status: true },
        { id: '123131', name: 'Affirm', pic: Affirm, status: true },
        { id: '123132', name: 'Bitcoin', pic: Bitcoin, status: true },
        { id: '123134', name: 'Klarna', pic: Klarna, status: true },
        { id: '123135', name: 'PayPal', pic: PayPal, status: true },
    ]

    return (
        <RadioGroup
            defaultValue="comfortable"
            className="flex flex-row justify-start gap-3 overflow-y-auto"
            onValueChange={setSelected}
        >
            {cardsData.map((card) => (
                <div
                    onClick={() => setSelected(card.id)}
                    key={card.id}
                    className={cn(
                        'flex h-24 w-32 min-w-[120px] cursor-pointer flex-row justify-start gap-3 rounded-2xl border-[1px] border-[#D3E0E4] p-4',
                        !card.status && 'text-[#ACC6CD]',
                        selected === card.id && 'border-[2px] border-[#3570DB]'
                    )}
                >
                    <div className="flex flex-col justify-start gap-1">
                        <span className="h-8 w-8">{card.pic}</span>
                        <span
                            className={cn(
                                'flex flex-row justify-start gap-2 text-sm font-medium',
                                card.status && 'text-[#3E5D66]',
                                selected === card.id && 'text-[#2A4BA3]'
                            )}
                        >
                            {card.name}{' '}
                        </span>
                    </div>
                </div>
            ))}
        </RadioGroup>
    )
}
export default SelectCard
