import { FC } from 'react'
import { useTranslations } from 'next-intl'
import { Truck } from 'iconsax-react'

const DeliverySection: FC = () => {
    const t = useTranslations()

    return (
        <section className="flex flex-col gap-3">
            <span className="text-base font-semibold text-grayscale-700">
                {t('delivery-types')}
            </span>

            <ul className="grid grid-cols-3 gap-4">
                <li className="col-span-3 flex flex-col items-center gap-3 rounded-xl border border-grayscale-200 bg-base-white p-4 text-grayscale-950">
                    <Truck size="24" />
                    <span className="text-xs font-semibold md:text-sm">
                        {t('qased-free-delivery')}
                    </span>
                </li>
            </ul>
        </section>
    )
}

export default DeliverySection
