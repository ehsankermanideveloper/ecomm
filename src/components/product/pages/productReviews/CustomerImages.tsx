import { FC } from 'react'
import { useTranslations } from 'next-intl'

import { TCustomersImagesResult } from '@/queries/reviews/useCustomersImages'

interface IProps {
    customerFiles: TCustomersImagesResult[]
}

const CustomerImages: FC<IProps> = ({ customerFiles }) => {
    const t = useTranslations()

    return (
        <section className="flex flex-col gap-6">
            <h3 className="text-xl font-bold text-grayscale-950">
                {t('customer-images')}
            </h3>
        </section>
    )
}

export default CustomerImages
