import { FC } from 'react'
import { useTranslations } from 'next-intl'
import { Box, Clock, I24Support, Moneys, TruckFast } from 'iconsax-react'
import { PiHourglassSimpleHighDuotone } from 'react-icons/pi'

import { TServiceItem } from '@/types/product'
import PaymentCOD from '@/components/icons/paymentCOD';

const Services: FC = () => {
    const t = useTranslations()




    const serviceItems: TServiceItem[] = [
        {
            icon: <Box size={32} />,
            text: t('diverse_products'),
        },
        {
            icon: <I24Support size={32} />,
            text: t('fast_support'),
        },
        {
            icon: <PaymentCOD size={32} />,
            text: t('cash_on_delivery'),
        },
        {
            icon: <TruckFast size={32} />,
            text: t('free_shipping'),
        },
    ]

    return (
        <ul
            className="mt-6 grid grid-cols-4 items-center justify-between gap-6 md:mt-0"
            aria-label="Product services"
        >
            {serviceItems.map(({ icon, text }, index) => (
                <li
                    key={`${text}-${index}`}
                    className="col-span-2 flex flex-col items-center gap-3 px-4 md:col-span-1"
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
