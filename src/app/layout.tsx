import React, { ReactNode } from 'react'
import './styles.css'
import { Metadata, Viewport } from 'next'
import Script from 'next/script'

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
        { rel: 'icon', url: '/favicon.png', sizes: '32x32', type: 'image/x-icon' }, // Added favicon
    ],
}


// Since we have a `not-found.tsx` page on the root, a layout file
// is required, even if it's just passing children through.
export default function RootLayout({ children }: Props) {
    return (
        <>
            {children}
            <Script
                id="goftino-widget"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `!function(){var i="dgdAag",a=window,d=document;function g(){var g=d.createElement("script"),s="https://www.goftino.com/widget/"+i,l=localStorage.getItem("goftino"+i);g.async=!0,g.src=l?s+"?o="+l:s;d.getElementsByTagName("head")[0].appendChild(g);}"complete"===d.readyState?g():a.attachEvent?a.attachEvent("onload",g):a.addEventListener("load",g,!1);}();`,
                }}
            />
        </>
    )
}
