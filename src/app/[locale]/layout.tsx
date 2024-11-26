import { Children } from '@/_types'
import MainLayout from '@/components/layout/mainLayout'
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
    const t = await getTranslations({ locale, namespace: 'LocaleLayout' })

    return {
        title: t('title'),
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
            <MainLayout>{children}</MainLayout>
        </NextIntlClientProvider>
    )
}
