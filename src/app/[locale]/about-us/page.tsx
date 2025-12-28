import AboutUs from '@/components/aboutUs'
import { LocaleCode } from '@/hooks/useLocale'
import { routing } from '@/i18n/routing'
import { ro } from 'date-fns/locale'
import { getTranslations } from 'next-intl/server'

const SITE_ORIGIN = 'https://4sough.com'

export async function generateMetadata({
    params: { locale },
}: {
    params: { locale: string }
}) {
    const t = await getTranslations({ locale })
    const isDefaultLocale = locale === routing.defaultLocale
    const canonical = isDefaultLocale ? '/about-us' : `/${locale}/about-us`

    return {
        title: t('page-title-about-us'),
        alternates: {
            canonical,
            languages: {
                fa: `${SITE_ORIGIN}/about-us`,
                'fa-AF': `${SITE_ORIGIN}/about-us`,
                ps: `${SITE_ORIGIN}/ps/about-us`,
                'ps-AF': `${SITE_ORIGIN}/ps/about-us`,
                en: `${SITE_ORIGIN}/en/about-us`,
                'en-AF': `${SITE_ORIGIN}/en/about-us`,
                'x-default': `${SITE_ORIGIN}/about-us`,
            },
        },
        robots: {
            index: process.env.NEXT_PUBLIC_SITE_URL === SITE_ORIGIN,
            follow: process.env.NEXT_PUBLIC_SITE_URL === SITE_ORIGIN,
        },
    }
}

export default async function Page({
    params: { locale },
}: {
    params: { locale: LocaleCode }
}) {
    return (
        <div>
            <AboutUs locale={locale} />
        </div>
    )
}
