import AboutUs from '@/components/aboutUs'
import { LocaleCode } from '@/hooks/useLocale'
import getAboutUsData from '@/queries/about-us/useAboutUs'
export default async function Page({
    params: { locale },
}: {
    params: { locale: LocaleCode }
}) {
    const data = await getAboutUsData(locale)

    return (
        <div>
            <AboutUs locale={locale} data={data} />
        </div>
    )
}
