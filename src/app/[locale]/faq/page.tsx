
import FAQ from '@/components/faq'
import { LocaleCode } from '@/hooks/useLocale'

export default function page({
    params: { locale },
}: {
    params: { locale: LocaleCode }
}) {
    return <FAQ locale={locale} />
}
