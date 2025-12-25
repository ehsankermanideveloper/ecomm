import { FC } from 'react'
import { useTranslations } from 'next-intl'
import { ShieldTick, Location } from 'iconsax-react'

interface IProps {
    city: string
}

const WarrantySection: FC<IProps> = ({ city }) => {
    const t = useTranslations()

    return (
        <section className="flex flex-col gap-6 text-base text-grayscale-950">
            <div className="flex items-start gap-2">
                <ShieldTick size="24" />
                {t('warranty-quality')}
            </div>

            <div className="flex items-start gap-2">
                <Location size="24" />
                {t('sell-city', { city })}
            </div>
        </section>
    )
}

export default WarrantySection
