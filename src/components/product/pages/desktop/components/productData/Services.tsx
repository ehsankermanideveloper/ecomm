import { FC } from 'react'
import { useTranslations } from 'next-intl'
import { Box, Clock, Moneys } from 'iconsax-react'
import { PiHourglassSimpleHighDuotone } from 'react-icons/pi'

import { TServiceItem } from '@/types/product'

const Services: FC = () => {
    const t = useTranslations()

    const serviceItems: TServiceItem[] = [
        {
            icon: <Box size={32} />,
            text: t('Free-Shipping'),
        },
        {
            icon: <Clock size={32} />,
            text: t('instant_delivery_herat'),
        },
        {
            icon: <Moneys size={32} />,
            text: t('cash_on_delivery'),
        },
        {
            icon: <PiHourglassSimpleHighDuotone size={32} />,
            text: t('seller-onboarding-24-7-selling'),
        },
    ]

    return (
        <ul className="flex items-center justify-between">
            {serviceItems.map(({ icon, text }) => (
                <li
                    key={text}
                    className="flex flex-col items-center gap-3 px-4"
                >
                    <div className="flex items-center justify-center rounded-full border-[3px] border-primary-50 bg-primary-100 p-2 text-primary-600">
                        {icon}
                    </div>
                    <span className="text-sm text-grayscale-800">{text}</span>
                </li>
            ))}
        </ul>
    )
}

export default Services
