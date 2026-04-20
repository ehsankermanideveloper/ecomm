'use client'

import { useEffect } from 'react'
import { useCustomerCity } from '../hooks/useCustomerCity'

const DEFER_MS = 3000

interface CustomerCityDetectorProps {
    /** If true, only fetches when cookie is not set. Default true. */
    onlyIfMissing?: boolean
}

/**
 * Invisible component that on mount tries to resolve user location via backend
 * and saves resolved cityId to cookie (customerCityId).
 * Runs in background (deferred) so it does not block other requests.
 */
export default function CustomerCityDetector({
    onlyIfMissing = true,
}: CustomerCityDetectorProps) {
    const { resolveAndSaveCity } = useCustomerCity({ onlyIfMissing })

    useEffect(() => {
        const runInBackground = () => {
            resolveAndSaveCity().catch(() => {})
        }

        if (typeof requestIdleCallback !== 'undefined') {
            const id = requestIdleCallback(runInBackground, { timeout: DEFER_MS })
            return () => cancelIdleCallback(id)
        }
        const t = setTimeout(runInBackground, DEFER_MS)
        return () => clearTimeout(t)
    }, [resolveAndSaveCity])

    return null
}
