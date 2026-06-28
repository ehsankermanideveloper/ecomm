import { FC } from 'react'
import { useTranslations } from 'next-intl'
import { ShieldTick, Location } from 'iconsax-react'

interface IProps {
    city: string
}

const WarrantySection: FC<IProps> = ({ city }) => {
    const t = useTranslations()

    return (
        <section
            className="flex flex-col gap-6 text-base text-grayscale-950"
            aria-label="Product warranty details"
        >
            <ul className="flex flex-col gap-6">
                <li className="flex items-start gap-2">
                    <ShieldTick size="24" />
                    {t('warranty-quality')}
                </li>

                <li className="flex items-start gap-2">
                    <Location size="24" />
                    {t('sell-city', { city })}
                </li>
            </ul>
        </section>
    )
}

export default WarrantySection
