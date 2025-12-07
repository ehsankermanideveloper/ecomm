import HomePageWidgets from '@/components/homePageWidgets'
import AboutHome from '@/components/homePageWidgets/aboutHome'
import { Locale } from '@/i18n/routing'
import getWidgetsData from '@/queries/widgets/getWidgetsData'

export const dynamic = 'force-static'

export async function generateStaticParams() {
    return [{ locale: 'en' }, { locale: 'fa' }, { locale: 'en' }]
}

export default async function IndexPage({
    params: { locale },
}: {
    params: { locale: Locale }
}) {
    const widgets = await getWidgetsData({ locale })

    return (
        <div>
            <HomePageWidgets widgetsData={widgets} />
            <AboutHome params={Promise.resolve({ locale: locale as Locale })} />
        </div>
    )
}
