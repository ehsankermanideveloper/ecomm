import clsx from 'clsx'
import { Inter } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import {
    getMessages,
    getTranslations,
    unstable_setRequestLocale,
} from 'next-intl/server'
import { Children } from '@/_types'
import AppProviders from '@/appProviders'
import { locales } from '@/config'
import MainLayout from '@/components/layout/mainLayout'
import { Metadata } from 'next'
import SpinnerMainPage from '@/components/loading/SpinnerMainPage'

const inter = Inter({ subsets: ['latin'] })

type Props = {
    params: { locale: string }
} & Children

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
    params: { locale },
}: Omit<Props, 'children'>) {
    const t = await getTranslations({ locale, namespace: 'LocaleLayout' })

    return {
        title: t('title'),
    }
}

export default async function LocaleLayout({
    children,
    params: { locale },
}: Props) {
    // Enable static rendering
    unstable_setRequestLocale(locale)

    // Providing all messages to the client
    // side is the easiest way to get started
    const messages = await getMessages()

    return (
        <html
            className="h-full"
            lang={locale}
            dir={locale === 'ar' ? 'rtl' : 'ltr'}
        >
            <body className={clsx('flex h-full flex-col')}>
                <NextIntlClientProvider messages={messages}>
                    <AppProviders>
                        <SpinnerMainPage />
                        <MainLayout>{children}</MainLayout>
                    </AppProviders>
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
