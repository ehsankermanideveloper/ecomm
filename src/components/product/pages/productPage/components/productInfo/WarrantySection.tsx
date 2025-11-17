import { FC } from 'react'
import { useTranslations } from 'next-intl'
import { Profile2User, RefreshLeftSquare, ShieldTick } from 'iconsax-react'

const WarrantySection: FC = () => {
    const t = useTranslations()

    return (
        <section className="flex flex-col gap-6 text-base text-grayscale-950">
            <div className="flex items-start gap-2">
                <RefreshLeftSquare size="24" />
                {t('returnable')}
            </div>

            <div className="flex items-start gap-2">
                <Profile2User size="24" />
                {t('free-delivery')}
            </div>

            <div className="flex items-start gap-2 font-semibold">
                <ShieldTick size="24" />
                {t('free-return')}
            </div>
        </section>
    )
}

export default WarrantySection
