import ContactUs from '@/components/contactUs'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { OrganizationJsonLd } from '@/components/seo/OrganizationJsonLd'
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
    const canonical = isDefaultLocale ? '/contact-us' : `/${locale}/contact-us`

    return {
        title: t('page-title-contact-us'),
        alternates: {
            canonical,
            languages: altLang('/contact-us'),
        },
    }
}

export default async function page() {
    const t = await getTranslations()
    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    { name: t('home-title'), path: '/' },
                    { name: t('contact-us'), path: '/contact-us' },
                ]}
            />
            <OrganizationJsonLd />
            <ContactUs />
        </>
    )
}
