import React, { ReactNode } from 'react'
import './styles.css'
import { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { cn } from '@/lib/utils'
import AppProviders from '@/appProviders'
import SpinnerMainPage from '@/components/loading/SpinnerMainPage'
import { DM_Sans, Yekan, Vazirmatn } from './fonts'
import { cookies } from 'next/headers'

type Props = {
    children: ReactNode
}

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    colorScheme: 'light',
}

export const metadata: Metadata = {
    title: 'PWA with Next 14',
    description: 'PWA application with Next 14',
    generator: 'Next.js',
    manifest: '/manifest.json',
    keywords: ['nextjs', 'nextjs14', 'next14', 'pwa', 'next-pwa'],
    icons: [
        { rel: 'apple-touch-icon', url: '/icons/logo-144x144.png' },
        {
            rel: 'icon',
            url: '/favicon.png',
            sizes: '32x32',
            type: 'image/x-icon',
        },
    ],
}

export default function RootLayout({ children }: Props) {
    const cookieStore = cookies()
    const lang = cookieStore.get('NEXT_LOCALE')?.value || 'en'
    const dir = lang === 'fa-AF' || lang === 'ps' ? 'rtl' : 'ltr'

    return (
        <html
            className={`h-full ${DM_Sans.variable} ${Yekan.variable} ${Vazirmatn.variable}`}
            lang={lang}
            dir={dir}
        >
            <body className={cn('flex h-full flex-col')}>
                <AppProviders>
                    <SpinnerMainPage />
                    {children}
                    <Script
                        id="goftino-widget"
                        strategy="afterInteractive"
                        dangerouslySetInnerHTML={{
                            __html: `!function(){var i="87PVez",a=window,d=document;function g(){var g=d.createElement("script"),s="https://www.goftino.com/widget/"+i,l=localStorage.getItem("goftino"+i);g.async=!0,g.src=l?s+"?o="+l:s;d.getElementsByTagName("head")[0].appendChild(g);}"complete"===d.readyState?g():a.attachEvent?a.attachEvent("onload",g):a.addEventListener("load",g,!1);}();`,
                        }}
                    />
                </AppProviders>
            </body>
        </html>
    )
}
