import { FC } from 'react'
import { useTranslations } from 'next-intl'

import Services from './Services'

const ProductData: FC = () => {
    const t = useTranslations()

    return (
        <section className="flex flex-col gap-5">
            <Services />
        </section>
    )
}

export default ProductData
