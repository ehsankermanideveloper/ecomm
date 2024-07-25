import { ReactNode } from 'react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'
import 'animate.css'
import './styles.css'
import { Metadata, Viewport } from 'next'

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
    manifest: '/manifest.webmanifest',
    keywords: ['nextjs', 'nextjs14', 'next14', 'pwa', 'next-pwa'],
    icons: [
        { rel: 'apple-touch-icon', url: '/icons/logo-144x144.png' },
        { rel: 'icon', url: '/icons/logo-144x144.png' },
    ],
}

// Since we have a `not-found.tsx` page on the root, a layout file
// is required, even if it's just passing children through.
export default function RootLayout({ children }: Props) {
    return children
}
