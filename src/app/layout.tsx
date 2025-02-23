const defaultLocale = process.env.NEXT_PUBLIC_DEFAULT_LOCALE
import AppProviders from '@/appProviders'
import SpinnerMainPage from '@/components/loading/SpinnerMainPage'
import { cn } from '@/lib/utils'
import { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import { ReactNode } from 'react'
import { DM_Sans, Vazirmatn, Yekan } from './fonts'
import './styles.css'
import './markdown.css'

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
    return children
}
