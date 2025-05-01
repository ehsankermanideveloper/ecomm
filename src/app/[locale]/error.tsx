'use client'

import PageLayout from '@/components/PageLayout'
import { useTranslations } from 'next-intl'

type Props = {
    error: Error
    reset(): void
}

export default function Error({ error, reset }: Props) {
    const t = useTranslations()

    return (
        <PageLayout title={t('error-page-title')}>
            <div>
                {t.rich('error-page-content', {
                    p: (chunks) => <p className="mt-4">{chunks}</p>,
                    retry: (chunks) => (
                        <button
                            className="text-white underline underline-offset-2"
                            onClick={reset}
                            type="button"
                        >
                            {chunks}
                        </button>
                    ),
                })}
            </div>
        </PageLayout>
    )
}
