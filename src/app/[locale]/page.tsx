import FaEnDatePicker from '@/components/form/datePicker/DariDatePicker'
import HomePageWidgets from '@/components/homePageWidgets'
import AboutHome from '@/components/homePageWidgets/aboutHome'
import { Locale, routing } from '@/i18n/routing'
import getWidgetsData from '@/queries/widgets/getWidgetsData'

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }))
}

export default async function IndexPage({
    params: { locale },
}: {
    params: { locale: Locale }
}) {
    const widgets = await getWidgetsData({ locale })

    return (
        <div className="space-y-4 lg:space-y-6">
            <HomePageWidgets widgetsData={widgets} />
            <AboutHome params={Promise.resolve({ locale })} />
        </div>
    )
}
