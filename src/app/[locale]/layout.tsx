import { Children } from '@/_types'
import MainLayout from '@/components/layout/mainLayout'
import SpinnerMainPage from '@/components/loading/SpinnerMainPage'
import ShowModalWithRedux from '@/components/ShowModalWithRedux/ShowModalWithRedux'
import { routing } from '@/i18n/routing'
import { NextIntlClientProvider } from 'next-intl'
import {
    getMessages,
    getTranslations,
    setRequestLocale,
} from 'next-intl/server'
import { notFound } from 'next/navigation'

type Props = {
    params: { locale: string }
} & Children

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
    params: { locale },
}: Omit<Props, 'children'>) {
    const t = await getTranslations({ locale })

    return {
        title: t('websiteName'),
    }
}

export default async function LocaleLayout({
    children,
    params: { locale },
}: Props) {
    // Ensure that the incoming `locale` is valid
    if (!routing.locales.includes(locale as any)) {
        notFound()
    }

    // Enable static rendering
    setRequestLocale(locale)

    // Providing all messages to the client
    // side is the easiest way to get started
    const messages = await getMessages()

    return (
        <NextIntlClientProvider messages={messages}>
            <MainLayout>
                <SpinnerMainPage />
                <ShowModalWithRedux />
                {children}
                {/* <Script
                                id="goftino-widget"
                                strategy="afterInteractive"
                                dangerouslySetInnerHTML={{
                                    __html: `!function(){var i="87PVez",a=window,d=document;function g(){var g=d.createElement("script"),s="https://www.goftino.com/widget/"+i,l=localStorage.getItem("goftino"+i);g.async=!0,g.src=l?s+"?o="+l:s;d.getElementsByTagName("head")[0].appendChild(g);}"complete"===d.readyState?g():a.attachEvent?a.attachEvent("onload",g):a.addEventListener("load",g,!1);}();`,
                                }}
                            /> */}
            </MainLayout>
        </NextIntlClientProvider>
    )
}
