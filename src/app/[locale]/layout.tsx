import { Children } from '@/_types'
import MainLayout from '@/components/layout/mainLayout'
import { locales } from '@/config'
import { NextIntlClientProvider } from 'next-intl'
import {
    getMessages,
    getTranslations,
    unstable_setRequestLocale,
} from 'next-intl/server'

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
        <NextIntlClientProvider messages={messages}>
            <MainLayout>{children}</MainLayout>
        </NextIntlClientProvider>
    )
}
