import AboutHome from '@/components/homePageWidgets/aboutHome'
import { OrganizationJsonLd } from '@/components/seo/OrganizationJsonLd'
import { Locale, routing } from '@/i18n/routing'
import PageWidgets from './_components/PageWidgets'
import { widgetsApi } from './_api'

export const revalidate = 5 * 60

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }))
}

export default async function IndexPage({
    params: { locale },
}: {
    params: { locale: Locale }
}) {
    const widgetsResponse = await widgetsApi()
    const widgets = widgetsResponse?.result || []

    return (
        <div className="space-y-4 lg:space-y-6">
            <PageWidgets data={widgets} />

            <div />
            {/* <AboutHome params={Promise.resolve({ locale })} /> */}

            <OrganizationJsonLd />
        </div>
    )
}
