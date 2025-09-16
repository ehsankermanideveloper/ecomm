import { ReactNode } from 'react'
import './markdown.css'
import './styles.css'

type Props = {
    children: ReactNode
}

// export const viewport: Viewport = {
//     width: 'device-width',
//     initialScale: 1,
//     maximumScale: 1,
//     userScalable: false,
//     colorScheme: 'light',
// }

// export const metadata: Metadata = {
//     title: '4Sough - Online Commerce',
//     description: '4Sough - Online Commerce',
//     generator: 'Next.js',
//     manifest: '/manifest.json',
//     keywords: ['4Sough'],
//     icons: [
//         { rel: 'apple-touch-icon', url: '/icons/logo-144x144.png' },
//         {
//             rel: 'icon',
//             url: '/favicon.png',
//             sizes: '32x32',
//             type: 'image/x-icon',
//         },
//     ],
// }

export default function RootLayout({ children }: Props) {
    return <>{children}</>
}
