import AboutUs from '@/components/aboutUs'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { OrganizationJsonLd } from '@/components/seo/OrganizationJsonLd'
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
            languages: altLang('/about-us'),
        },
        robots: {
            index: process.env.NEXT_PUBLIC_ENV === 'production',
            follow: process.env.NEXT_PUBLIC_ENV === 'production',
        },
    }
}

export default async function Page({
    params: { locale },
}: {
    params: { locale: LocaleCode }
}) {
    const t = await getTranslations()
    return (
        <div>
            <BreadcrumbJsonLd
                items={[
                    { name: t('home-title'), path: '/' },
                    {
                        name: t.rich('about-us', {
                            count: 4,
                            num: (chunks) => (
                                <span
                                    style={{
                                        fontFamily: 'DM Sans',
                                    }}
                                >
                                    {chunks}
                                </span>
                            ),
                        }),
                        path: '/about-us',
                    },
                ]}
            />
            <OrganizationJsonLd />
            <AboutUs locale={locale} />
        </div>
    )
}
