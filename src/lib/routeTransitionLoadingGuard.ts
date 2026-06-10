/**
 * Wrap synchronous `history.pushState` / `replaceState` calls that only sync UI
 * (modals, auth query params, etc.) so RouteTransitionLoading does not treat them
 * as a full App Router navigation.
 */
let suppressDepth = 0

export function isRouteTransitionLoadingSuppressed(): boolean {
    return suppressDepth > 0
}

export function withRouteLoadingSuppressed<T>(fn: () => T): T {
    suppressDepth += 1
    try {
        return fn()
    } finally {
        suppressDepth -= 1
    }
}
