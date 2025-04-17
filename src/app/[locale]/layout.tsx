import { Children } from '@/_types'
import Header from '@/components/headers/header'

import SpinnerMainPage from '@/components/loading/SpinnerMainPage'
import ShowModalWithRedux from '@/components/ShowModalWithRedux/ShowModalWithRedux'
import { Locale, routing } from '@/i18n/routing'
import { NextIntlClientProvider } from 'next-intl'
import {
    getMessages,
    getTranslations,
    setRequestLocale,
} from 'next-intl/server'
import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'

type Props = {
    params: { locale: Locale }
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
    const AppProviders = dynamic(() => import('@/appProviders'))
    const MainLayout = dynamic(() => import('@/components/layout/mainLayout'))

    return (
        <NextIntlClientProvider messages={messages}>
            <AppProviders>
                <MainLayout>
                    <SpinnerMainPage />
                    <ShowModalWithRedux />
                    {children}
                </MainLayout>
            </AppProviders>
        </NextIntlClientProvider>
    )
}
