import { useLocale } from 'next-intl'

export default function useDir() {
    const locale = useLocale()

    return locale === 'ps' || locale === 'fa-AF' ? 'rtl' : 'ltr'
}
