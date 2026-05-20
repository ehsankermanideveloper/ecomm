'use client'

import useLoading from '@/hooks/useLoading'
import { isRouteTransitionLoadingSuppressed } from '@/lib/routeTransitionLoadingGuard'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef } from 'react'

const SHOW_DELAY_MS = 180
const FORCE_STOP_MS = 30000
const DRAG_THRESHOLD_PX = 8
const IGNORE_CLICK_AFTER_DRAG_MS = 350

/**
 * Clicks on controls inside linked cards should not be treated as route navigation.
 * Do NOT include [role="button"] here, because real links may use role="button".
 */
const CLIENT_ACTION_SELECTOR =
    'button, input, select, textarea, [data-no-route-loading]'

const normalizePathname = (pathname: string) => {
    if (!pathname) return '/'

    if (pathname.length > 1 && pathname.endsWith('/')) {
        return pathname.slice(0, -1)
    }

    return pathname
}

const getCurrentPathKey = () => {
    return normalizePathname(window.location.pathname)
}

const getPathKey = (url: URL) => {
    return normalizePathname(url.pathname)
}

const isClientActionClick = (target: HTMLElement | null) => {
    if (!target) return false

    return Boolean(target.closest(CLIENT_ACTION_SELECTOR))
}

/**
 * Route transition loading should only run when the pathname changes.
 * Query string and hash changes are ignored.
 */
const isPathnameNavigation = (
    nextUrl: URL,
    currentPathname: string = window.location.pathname,
) => {
    return getPathKey(nextUrl) !== normalizePathname(currentPathname)
}

const isModifiedClick = (event: MouseEvent) => {
    return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
}

const isInternalAnchorNavigation = (
    anchor: HTMLAnchorElement,
    currentPathname?: string,
) => {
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

        /**
         * Important:
         * If only query string or hash changes, pathname is the same.
         * In that case, global route loading should not start.
         */
        if (!isPathnameNavigation(url, currentPathname)) return false

        return true
    } catch {
        return false
    }
}

export default function RouteTransitionLoading() {
    const { setLoading } = useLoading()
    const pathname = usePathname()

    const currentPathRef = useRef('')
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

                const currentPath =
                    currentPathRef.current || getCurrentPathKey()

                if (!isPathnameNavigation(url, currentPath)) return

                startLoading()
            } catch {
                // Ignore invalid URLs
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

    /**
     * This effect runs when the real pathname changes.
     * Query string changes do not trigger loading stop/start logic anymore.
     */
    useEffect(() => {
        currentPathRef.current = normalizePathname(pathname)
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

        /**
         * This capture listener only blocks the accidental click generated after dragging.
         * It does not start loading.
         */
        const onCaptureClick = (event: MouseEvent) => {
            if (!ignoreNextClickRef.current && !isDraggingRef.current) return

            const target = event.target as HTMLElement | null
            const anchor = target?.closest('a[href]')

            if (!anchor) return

            event.preventDefault()
            event.stopPropagation()

            ignoreNextClickRef.current = false
            isDraggingRef.current = false
        }

        /**
         * Main click listener.
         * Important:
         * Do not check event.defaultPrevented here.
         * Next Link may prevent the default browser navigation for client-side routing.
         */
        const onDocumentClick = (event: MouseEvent) => {
            if (event.button !== 0) return
            if (isModifiedClick(event)) return
            if (ignoreNextClickRef.current || isDraggingRef.current) return

            const target = event.target as HTMLElement | null

            if (isClientActionClick(target)) return

            const anchor = target?.closest(
                'a[href]',
            ) as HTMLAnchorElement | null

            if (!anchor) return

            const currentPath = currentPathRef.current || getCurrentPathKey()

            if (!isInternalAnchorNavigation(anchor, currentPath)) return

            const nextUrl = new URL(anchor.href, window.location.href)

            if (!isPathnameNavigation(nextUrl, currentPath)) return

            startLoading()
        }

        const onPopState = () => {
            const nextPath = getCurrentPathKey()
            const currentPath = currentPathRef.current || nextPath

            /**
             * If only query string changed through back/forward,
             * do not start global route loading.
             */
            if (nextPath === currentPath) return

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

        document.addEventListener('click', onCaptureClick, true)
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