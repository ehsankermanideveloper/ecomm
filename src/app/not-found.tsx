// 'use client'
import Providers from '@/appProviders/Providers'
import Page404 from '@/components/errorPages/404'
import MainLayout from '@/components/layout/mainLayout'
import { Locale } from '@/i18n/routing'
import { getCategoryTree } from '@/queries/categories/useMegaCategories'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { cookies } from 'next/headers'

export default async function NotFound() {
    const locale = cookies().get('NEXT_LOCALE')?.value ?? 'fa-AF'
    const messages = await getMessages()
    const isRTL = ['fa-AF', 'fa', 'ps'].includes(locale)
    const categoryTree = await getCategoryTree()

    return (
        <html lang={locale} dir={isRTL ? 'rtl' : 'ltr'}>
            <body style={{ position: 'relative' }}>
                <NextIntlClientProvider messages={messages}>
                    <Providers>
                        <MainLayout
                            categoryTree={categoryTree?.result ?? []}
                            locale={locale as Locale}
                            className="min-h-[calc(100vh-100)]"
                        >
                            <Page404 />
                        </MainLayout>
                    </Providers>
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
