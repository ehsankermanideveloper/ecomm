import { FC } from 'react'
import { useTranslations } from 'next-intl'

import { Link } from '@/navigation'

const ReturnPolicy: FC = () => {
    const t = useTranslations()

    return (
        <section aria-labelledby="return-policy-heading">
            <h3
                id="return-policy-heading"
                className="text-base font-bold text-grayscale-950 md:text-lg"
            >
                {t('return-product-policy')}
            </h3>

            <p className="mt-3 block text-sm text-grayscale-800">
                {t.rich('return-policy-3', {
                    link: (chunks) => (
                        <Link
                            href={{
                                pathname: '/policy',
                                hash: 'return',
                            }}
                            className="text-sm text-primary-600 underline"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {chunks}
                        </Link>
                    ),
                })}
            </p>
        </section>
    )
}

export default ReturnPolicy
