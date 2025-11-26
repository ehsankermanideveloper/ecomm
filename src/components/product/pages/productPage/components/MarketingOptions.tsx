import React, { ReactNode } from 'react'
import { PiHourglassSimpleHighDuotone } from 'react-icons/pi'
import { HiOutlineBanknotes } from 'react-icons/hi2'
import { Box, Clock, Moneys } from 'iconsax-react'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'

type MarketingOptionsItem = {
    icon: ReactNode
    text: string
}

type MarketingOptionsProps = {
    className?: string
}

export default function MarketingOptions({ className }: MarketingOptionsProps) {
    const t = useTranslations()

    const options: MarketingOptionsItem[] = [
        {
            icon: <Box size={36} />,
            text: t('Free-Shipping'),
        },
        {
            icon: <Clock size={36} />,
            text: t('instant_delivery_herat'),
        },
        {
            icon: <Moneys size={36} />,
            text: t('cash_on_delivery'),
        },
        {
            icon: <PiHourglassSimpleHighDuotone size={36} />,
            text: t('seller-onboarding-24-7-selling'),
        },
    ]

    return (
        <div className={cn('grid w-full grid-cols-12 gap-y-9', className)}>
            {options?.map(({ icon, text }) => (
                <span
                    className="col-span-6 flex flex-col items-center justify-start gap-6 text-base font-normal text-grayscale-950 lg:col-span-3"
                    key={text}
                >
                    {icon}
                    {text}
                </span>
            ))}
        </div>
    )
}
