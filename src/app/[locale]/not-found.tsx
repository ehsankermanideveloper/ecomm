'use client'
import { useTranslations } from 'next-intl'
import PageLayout from '@/components/PageLayout'
import useLocale from '@/hooks/useLocale'

// Note that `app/[locale]/[...rest]/page.tsx`
// is necessary for this page to render.

export default function NotFoundPage() {
    const t = useTranslations()
    const { locale } = useLocale()

    return (
        <PageLayout
            locale={locale?.localeCode}
            title={t('not-found-page-title')}
        >
            <p className="max-w-[28.75rem]">{t('not-found-page-content')}</p>
            hhakshdakhdkhakjhsdkhkajd
        </PageLayout>
    )
}
