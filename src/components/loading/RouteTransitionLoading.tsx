'use client'

import useLoading from '@/hooks/useLoading'
import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, useRef } from 'react'

const isInternalAnchorNavigation = (anchor: HTMLAnchorElement) => {
    const href = anchor.getAttribute('href')
    if (!href || href.startsWith('#')) return false
    if (anchor.hasAttribute('download')) return false
    if (anchor.target && anchor.target !== '_self') return false
    if (anchor.getAttribute('rel') === 'external') return false

    try {
        const url = new URL(anchor.href, window.location.href)
        return url.origin === window.location.origin
    } catch {
        return false
    }
}

export default function RouteTransitionLoading() {
    const { setLoading } = useLoading()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const stopLoadingTimerRef = useRef<number | null>(null)
    const currentUrlRef = useRef('')

    useEffect(() => {
        currentUrlRef.current = `${window.location.pathname}${window.location.search}`
        setLoading(false)

        if (stopLoadingTimerRef.current) {
            window.clearTimeout(stopLoadingTimerRef.current)
            stopLoadingTimerRef.current = null
        }
    }, [pathname, searchParams, setLoading])

    useEffect(() => {
        const startLoading = () => {
            setLoading(true)
            if (stopLoadingTimerRef.current) {
                window.clearTimeout(stopLoadingTimerRef.current)
            }
            stopLoadingTimerRef.current = window.setTimeout(() => {
                setLoading(false)
                stopLoadingTimerRef.current = null
            }, 30000)
        }

        const onDocumentClick = (event: MouseEvent) => {
            if (event.defaultPrevented || event.button !== 0) return
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
                return

            const target = event.target as HTMLElement | null
            const anchor = target?.closest('a')
            if (!anchor || !isInternalAnchorNavigation(anchor)) return

            const nextUrl = `${anchor.pathname}${anchor.search}`
            if (nextUrl === currentUrlRef.current) return
            startLoading()
        }

        const onPopState = () => startLoading()

        document.addEventListener('click', onDocumentClick, true)
        window.addEventListener('popstate', onPopState)

        return () => {
            document.removeEventListener('click', onDocumentClick, true)
            window.removeEventListener('popstate', onPopState)
            if (stopLoadingTimerRef.current) {
                window.clearTimeout(stopLoadingTimerRef.current)
            }
        }
    }, [setLoading])

    return null
}
