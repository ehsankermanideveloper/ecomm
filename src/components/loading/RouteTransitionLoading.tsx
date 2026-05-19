'use client'

import useLoading from '@/hooks/useLoading'
import { isRouteTransitionLoadingSuppressed } from '@/lib/routeTransitionLoadingGuard'
import { usePathname, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useRef } from 'react'

const SHOW_DELAY_MS = 180
const FORCE_STOP_MS = 30000
const DRAG_THRESHOLD_PX = 8
const IGNORE_CLICK_AFTER_DRAG_MS = 350

/** Clicks on controls inside linked cards (favorite, etc.) are not route navigation. */
const CLIENT_ACTION_SELECTOR =
    'button, input, select, textarea, [role="button"], [data-no-route-loading]'

const isClientActionClick = (target: HTMLElement | null) => {
    if (!target) return false
    return Boolean(target.closest(CLIENT_ACTION_SELECTOR))
}

const getCurrentUrlKey = () => {
    return `${window.location.pathname}${window.location.search}`
}

const getUrlKey = (url: URL) => {
    return `${url.pathname}${url.search}`
}

/** Route transition loading only applies when the pathname changes (real page navigation). */
const isPathnameNavigation = (
    nextUrl: URL,
    currentPathname: string = window.location.pathname,
) => nextUrl.pathname !== currentPathname

const isModifiedClick = (event: MouseEvent) => {
    return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
}

const isInternalAnchorNavigation = (anchor: HTMLAnchorElement) => {
    const href = anchor.getAttribute('href')

    if (!href) return false
    if (href.startsWith('#')) return false
    if (href.startsWith('mailto:')) return false
    if (href.startsWith('tel:')) return false
    if (anchor.hasAttribute('download')) return false
    if (anchor.target && anchor.target !== '_self') return false

    const rel = anchor.getAttribute('rel')
    if (rel?.includes('external')) return false

    if (anchor.closest('[data-no-route-loading]')) return false

    try {
        const url = new URL(anchor.href, window.location.href)

        if (url.origin !== window.location.origin) return false

        const currentUrl = getCurrentUrlKey()
        const nextUrl = getUrlKey(url)

        if (nextUrl === currentUrl) return false

        const onlyHashChanged =
            url.pathname === window.location.pathname &&
            url.search === window.location.search &&
            url.hash

        if (onlyHashChanged) return false

        if (!isPathnameNavigation(url)) return false

        return true
    } catch {
        return false
    }
}

export default function RouteTransitionLoading() {
    const { setLoading } = useLoading()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const currentUrlRef = useRef('')
    const showTimerRef = useRef<number | null>(null)
    const forceStopTimerRef = useRef<number | null>(null)

    const pointerStartRef = useRef<{
        x: number
        y: number
    } | null>(null)

    const isDraggingRef = useRef(false)
    const ignoreNextClickRef = useRef(false)
    const ignoreClickTimerRef = useRef<number | null>(null)

    const clearTimers = useCallback(() => {
        if (showTimerRef.current) {
            window.clearTimeout(showTimerRef.current)
            showTimerRef.current = null
        }

        if (forceStopTimerRef.current) {
            window.clearTimeout(forceStopTimerRef.current)
            forceStopTimerRef.current = null
        }
    }, [])

    const stopLoading = useCallback(() => {
        clearTimers()
        setLoading(false)
    }, [clearTimers, setLoading])

    const startLoading = useCallback(() => {
        clearTimers()

        showTimerRef.current = window.setTimeout(() => {
            setLoading(true)
            showTimerRef.current = null

            forceStopTimerRef.current = window.setTimeout(() => {
                setLoading(false)
                forceStopTimerRef.current = null
            }, FORCE_STOP_MS)
        }, SHOW_DELAY_MS)
    }, [clearTimers, setLoading])

    const startLoadingForUrl = useCallback(
        (nextUrl: string | URL | null | undefined) => {
            if (!nextUrl) return

            try {
                const url = new URL(String(nextUrl), window.location.href)

                if (url.origin !== window.location.origin) return

                const nextUrlKey = getUrlKey(url)
                const currentUrlKey = currentUrlRef.current || getCurrentUrlKey()

                if (nextUrlKey === currentUrlKey) return
                if (!isPathnameNavigation(url)) return

                startLoading()
            } catch {
                // ignore invalid urls
            }
        },
        [startLoading],
    )

    const markIgnoreNextClick = useCallback(() => {
        ignoreNextClickRef.current = true

        if (ignoreClickTimerRef.current) {
            window.clearTimeout(ignoreClickTimerRef.current)
        }

        ignoreClickTimerRef.current = window.setTimeout(() => {
            ignoreNextClickRef.current = false
            ignoreClickTimerRef.current = null
        }, IGNORE_CLICK_AFTER_DRAG_MS)
    }, [])

    useEffect(() => {
        const search = searchParams?.toString()
        currentUrlRef.current = `${pathname}${search ? `?${search}` : ''}`
    }, [pathname, searchParams])

    useEffect(() => {
        stopLoading()
    }, [pathname, stopLoading])

    useEffect(() => {
        const onPointerDown = (event: PointerEvent) => {
            if (event.button !== 0) return

            pointerStartRef.current = {
                x: event.clientX,
                y: event.clientY,
            }

            isDraggingRef.current = false
        }

        const onPointerMove = (event: PointerEvent) => {
            const start = pointerStartRef.current
            if (!start) return

            const dx = Math.abs(event.clientX - start.x)
            const dy = Math.abs(event.clientY - start.y)

            if (dx > DRAG_THRESHOLD_PX || dy > DRAG_THRESHOLD_PX) {
                isDraggingRef.current = true
                markIgnoreNextClick()
            }
        }

        const onPointerUp = () => {
            if (isDraggingRef.current) {
                markIgnoreNextClick()
            }

            pointerStartRef.current = null
        }

        const onPointerCancel = () => {
            pointerStartRef.current = null
            isDraggingRef.current = false
            markIgnoreNextClick()
        }

        const onCaptureClick = (event: MouseEvent) => {
            if (!ignoreNextClickRef.current && !isDraggingRef.current) return

            const target = event.target as HTMLElement | null
            const anchor = target?.closest('a[href]')

            if (!anchor) return

            // این click در واقع نتیجه drag بوده، نه کلیک واقعی برای navigation
            event.preventDefault()
            event.stopPropagation()

            ignoreNextClickRef.current = false
            isDraggingRef.current = false
        }

        const onDocumentClick = (event: MouseEvent) => {
            if (event.button !== 0) return
            if (isModifiedClick(event)) return
            if (ignoreNextClickRef.current || isDraggingRef.current) return
            if (event.defaultPrevented) return

            const target = event.target as HTMLElement | null
            if (isClientActionClick(target)) return

            const anchor = target?.closest('a[href]') as HTMLAnchorElement | null

            if (!anchor) return
            if (!isInternalAnchorNavigation(anchor)) return

            const nextUrl = new URL(anchor.href, window.location.href)
            const nextUrlKey = getUrlKey(nextUrl)

            if (nextUrlKey === currentUrlRef.current) return

            startLoading()
        }

        const onPopState = () => {
            startLoading()
        }

        const originalPushState = window.history.pushState
        const originalReplaceState = window.history.replaceState

        window.history.pushState = function (...args) {
            if (!isRouteTransitionLoadingSuppressed()) {
                const url = args[2]
                startLoadingForUrl(url)
            }
            return originalPushState.apply(window.history, args)
        }

        window.history.replaceState = function (...args) {
            if (!isRouteTransitionLoadingSuppressed()) {
                const url = args[2]
                startLoadingForUrl(url)
            }
            return originalReplaceState.apply(window.history, args)
        }

        document.addEventListener('pointerdown', onPointerDown, true)
        document.addEventListener('pointermove', onPointerMove, true)
        document.addEventListener('pointerup', onPointerUp, true)
        document.addEventListener('pointercancel', onPointerCancel, true)

        // فقط برای block کردن click بعد از drag
        document.addEventListener('click', onCaptureClick, true)

        // برای شروع loading، دیگر capture نگذار
        document.addEventListener('click', onDocumentClick)

        window.addEventListener('popstate', onPopState)
        window.addEventListener('pageshow', stopLoading)

        return () => {
            document.removeEventListener('pointerdown', onPointerDown, true)
            document.removeEventListener('pointermove', onPointerMove, true)
            document.removeEventListener('pointerup', onPointerUp, true)
            document.removeEventListener('pointercancel', onPointerCancel, true)

            document.removeEventListener('click', onCaptureClick, true)
            document.removeEventListener('click', onDocumentClick)

            window.removeEventListener('popstate', onPopState)
            window.removeEventListener('pageshow', stopLoading)

            window.history.pushState = originalPushState
            window.history.replaceState = originalReplaceState

            if (ignoreClickTimerRef.current) {
                window.clearTimeout(ignoreClickTimerRef.current)
            }

            stopLoading()
        }
    }, [markIgnoreNextClick, startLoading, startLoadingForUrl, stopLoading])

    return null
}