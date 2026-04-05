'use client'

import PageLayout from '@/components/PageLayout'
import { isSentryEnabled } from '@/lib/sentry/config'
import { NetworkError } from '@/queries/fetchWithAuth/fetchWithAuth'
import * as Sentry from '@sentry/nextjs'
import { useTranslations } from 'next-intl'
import { useEffect } from 'react'

type Props = {
    error: Error
    reset(): void
}

export default function Error({ error, reset }: Props) {
    const t = useTranslations()
    const isNetworkError = error instanceof NetworkError

    useEffect(() => {
        if (isSentryEnabled()) {
            Sentry.captureException(error)
        }
    }, [error])

    return (
        <PageLayout title={t('error-page-title')}>
            <div>
                {isNetworkError ? (
                    <>
                        <p className="mt-4">
                            اتصال به سرور برقرار نشد. لطفاً اتصال اینترنت را
                            بررسی کرده و دوباره تلاش کنید.
                        </p>
                        <p className="mt-4">
                            <button
                                className="text-white underline underline-offset-2"
                                onClick={reset}
                                type="button"
                            >
                                تلاش مجدد
                            </button>
                        </p>
                    </>
                ) : (
                    <>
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
                    </>
                )}
            </div>
        </PageLayout>
    )
}
