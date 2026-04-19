import HomePageWidgets from '@/components/homePageWidgets'
import AboutHome from '@/components/homePageWidgets/aboutHome'
import { OrganizationJsonLd } from '@/components/seo/OrganizationJsonLd'
import { getCustomerCityIdFromServerCookies } from '@/feature/customerCity/cookie.server'
import { Locale, routing } from '@/i18n/routing'
import getWidgetsData from '@/queries/widgets/getWidgetsData'
import { getTrendingProduct } from '@/queries/widgets/useTrendingProduct'

/** ISR: revalidate this page every 5 minutes (matches widgets fetch). */
export const revalidate = 5 * 60

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }))
}

export default async function IndexPage({
    params: { locale },
}: {
    params: { locale: Locale }
}) {
    const widgets = await getWidgetsData({ locale })
    const trendingData = await getTrendingProduct({ locale })

    return (
        <div className="space-y-4 lg:space-y-6">
            <HomePageWidgets
                trendingData={trendingData?.result}
                widgetsData={widgets}
            />

            <AboutHome params={Promise.resolve({ locale })} />

            <OrganizationJsonLd />
        </div>
    )
}
