import AboutUs from '@/components/aboutUs'
import { LocaleCode } from '@/hooks/useLocale'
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
