import { FC } from 'react'
import { useTranslations } from 'next-intl'

const DeliverySection: FC = () => {
    const t = useTranslations()

    return (
        <section className="flex flex-col gap-6 text-base text-grayscale-950"></section>
    )
}

export default DeliverySection
