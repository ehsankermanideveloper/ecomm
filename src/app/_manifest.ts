
import { getTranslations } from 'next-intl/server'
import { defaultLocale } from '@/config'
import { MetadataRoute } from 'next/types'

export default async function manifest(): Promise<MetadataRoute.Manifest> {
    const locale = defaultLocale
    // const t = await getTranslations({ locale })

    return {
        name: 'websiteName',
        start_url: '/',
        theme_color: '#101E33',
    }
}
