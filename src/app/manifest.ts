import { MetadataRoute } from 'next'
import { getTranslations } from 'next-intl/server'
import { defaultLocale } from '@/config'

export default async function manifest(): Promise<MetadataRoute.Manifest> {
    const locale = defaultLocale
    const t = await getTranslations({ locale })

    return {
        name: t('websiteName'),
        start_url: '/',
        theme_color: '#101E33',
    }
}
