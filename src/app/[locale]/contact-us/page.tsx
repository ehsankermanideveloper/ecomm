import ContactUs from '@/components/contactUs'
import { routing } from '@/i18n/routing'
import { getTranslations } from 'next-intl/server'

const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://4sough.com'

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
            languages: {
                fa: `${SITE_ORIGIN}/contact-us`,
                'fa-AF': `${SITE_ORIGIN}/contact-us`,
                ps: `${SITE_ORIGIN}/ps/contact-us`,
                'ps-AF': `${SITE_ORIGIN}/ps/contact-us`,
                en: `${SITE_ORIGIN}/en/contact-us`,
                'en-AF': `${SITE_ORIGIN}/en/contact-us`,
                'x-default': `${SITE_ORIGIN}/contact-us`,
            },
        },
    }
}

export default function page() {
    return <ContactUs />
}
