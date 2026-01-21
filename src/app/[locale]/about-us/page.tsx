import AboutUs from '@/components/aboutUs'
import { LocaleCode } from '@/hooks/useLocale'
import { routing } from '@/i18n/routing'
import { altLang } from '@/lib/altLang'
import { getTranslations } from 'next-intl/server'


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
            languages:altLang('/about-us') ,
        },
        robots: {
            index: process.env.NEXT_PUBLIC_ENV==="production",
            follow: process.env.NEXT_PUBLIC_ENV==="production",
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
