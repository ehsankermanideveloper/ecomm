import React, { ReactNode } from 'react'
import { PiHourglassSimpleHighDuotone } from 'react-icons/pi'
import { HiOutlineBanknotes } from 'react-icons/hi2'
import { Box, Clock, Moneys } from 'iconsax-react'
import { cn } from '@/lib/utils'

type MarketingOptionsItem = {
    icon: ReactNode
    text: string
}

type MarketingOptionsProps = {
    className?: string
}

const options: MarketingOptionsItem[] = [
    {
        icon: <Box size={36} />,
        text: 'ارسال رایگان',
    },
    {
        icon: <Clock size={36} />,
        text: 'تحویل فوری در هرات',
    },
    {
        icon: <Moneys size={36} />,
        text: 'پرداخت در محل',
    },
    {
        icon: <Moneys size={36} />,
        text: 'گارانتی ۲۴ ساعته',
    },
]

export default function MarketingOptions({ className }: MarketingOptionsProps) {
    
    return (
        <div
            className={cn(
                ' grid grid-cols-12 w-full gap-y-9',
                className
            )}
        >
            {options?.map(({ icon, text }) => (
                <span
                    className="col-span-6 lg:col-span-3 flex flex-col justify-start items-center gap-6 text-base font-normal text-grayscale-950"
                    key={text}
                >
                    {icon}
                    {text}
                </span>
            ))}
        </div>
    )
}
