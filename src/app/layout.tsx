import { ReactNode } from 'react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'animate.css'
import './styles.css'
import { Metadata } from 'next'

type Props = {
    children: ReactNode
}

export const metadata: Metadata = {
    title: 'PWA with Next 14',
    description: 'PWA application with Next 14',
    generator: 'Next.js',
    manifest: '/manifest.json',
    keywords: ['nextjs', 'nextjs14', 'next14', 'pwa', 'next-pwa'],
    viewport:
        'minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, viewport-fit=cover',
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
