import HomePageWidgets from '@/components/homePageWidgets'
import AboutHome from '@/components/homePageWidgets/aboutHome'
import { Locale, routing } from '@/i18n/routing'
import getWidgetsData from '@/queries/widgets/getWidgetsData'
import { getTrendingProduct } from '@/queries/widgets/useTrendingProduct'
// import { headers } from 'next/headers'

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }))
}

export default async function IndexPage({
    params: { locale },
}: {
    params: { locale: Locale }
}) {
    //  const device = headers().get('x-device')
    const widgets = await getWidgetsData({ locale })
    // const isMobile = device === 'mobile'
    const trendingData = await getTrendingProduct({ locale })

    return (
        <div className="space-y-4 lg:space-y-6">
            <HomePageWidgets
                className="lg:hidden"
                isMobile={true}
                trendingData={trendingData?.result}
                widgetsData={widgets}
            />
            <HomePageWidgets
                isMobile={false}
                className="hidden flex-col lg:flex"
                trendingData={trendingData?.result}
                widgetsData={widgets}
            />
            <AboutHome params={Promise.resolve({ locale })} />
        </div>
    )
}
