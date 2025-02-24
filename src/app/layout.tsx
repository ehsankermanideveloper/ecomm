import AppProviders from '@/appProviders'
import { Metadata, Viewport } from 'next'
import { ReactNode } from 'react'
import { DM_Sans, Vazirmatn, Yekan } from './fonts'
import './markdown.css'
import './styles.css'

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
    title: 'PWA 4Sough',
    description: 'PWA application with Next 14',
    generator: 'Next.js',
    manifest: '/manifest.json',
    keywords: ['4Sough'],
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
    return (
        <html
            className={` ${DM_Sans.variable} ${Yekan.variable} ${Vazirmatn.variable}`}
        >
            <body className={'flex h-full flex-col'}>
                <AppProviders>{children}</AppProviders>
            </body>
        </html>
    )
}
