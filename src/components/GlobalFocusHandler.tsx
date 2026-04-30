'use client'

import useResponsive from '@/lib/useResponsive'
import { useEffect } from 'react'

export default function GlobalFocusHandler() {
    const { isDesktop } = useResponsive()

    useEffect(() => {
        if (isDesktop) return

        const isWebView = /wv|WebView|Android.*(; wv)/i.test(
            navigator.userAgent
        )

        const handleFocus = (e: FocusEvent) => {
            const target = e.target as HTMLElement
            const isInput =
                target.tagName === 'INPUT' || target.tagName === 'TEXTAREA'

            if (isInput) {
                const delay = isWebView ? 500 : 300

                setTimeout(() => {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                    })

                    if (isWebView && /android/i.test(navigator.userAgent)) {
                        setTimeout(() => {
                            target.scrollIntoView({
                                behavior: 'smooth',
                                block: 'center',
                            })
                        }, 100)
                    }
                }, delay)
            }
        }

        window.addEventListener('focus', handleFocus, true)
        return () => window.removeEventListener('focus', handleFocus, true)
    }, [isDesktop])

    return null
}
