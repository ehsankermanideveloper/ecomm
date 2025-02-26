import { useTranslations } from 'next-intl'
import { unstable_setRequestLocale } from 'next-intl/server'
import PageLayout from '@/components/PageLayout'

type Props = {
    params: { locale: string }
}

export default function PathnamesPage({ params: { locale } }: Props) {
    // Enable static rendering
    unstable_setRequestLocale(locale)

    const t = useTranslations()

    return (
        <PageLayout title={t('pathnames-page-title')}>
            <div className="max-w-[30.625rem]">
                {t.rich('pathnames-page-content', {
                    p: (chunks) => <p className="mt-4">{chunks}</p>,
                    code: (chunks) => (
                        <code className="font-mono text-white">{chunks}</code>
                    ),
                })}
            </div>
        </PageLayout>
    )
}
