'use client'

import { withRouteLoadingSuppressed } from '@/lib/routeTransitionLoadingGuard'
import { useCallback, useEffect, useState } from 'react'

interface SetParamProps {
    name: string
    value: string | boolean
}

export default function useQueryParamsNoReload() {
    const [params, setParams] = useState<URLSearchParams | null>(null)

    useEffect(() => {
        if (typeof window === 'undefined') return
        setParams(new URLSearchParams(window.location.search))
    }, [])

    const param = useCallback(
        (key: string) => {
            if (!params) return null
            return params.get(key)
        },
        [params]
    )

    const updateUrl = useCallback((newParams: URLSearchParams) => {
        if (typeof window === 'undefined') return

        const search = newParams.toString()
        const base = window.location.pathname
        const hash = window.location.hash || ''

        const newUrl = search ? `${base}?${search}${hash}` : `${base}${hash}`

        withRouteLoadingSuppressed(() => {
            window.history.replaceState(null, '', newUrl)
        })
        setParams(newParams)
    }, [window])

    const clear = useCallback(
        (name: string) => {
            const current = params ?? new URLSearchParams()
            const newParams = new URLSearchParams(current.toString())
            newParams.delete(name)

            updateUrl(newParams)
        },
        [params, updateUrl]
    )

    const setParam = useCallback(
        (props: SetParamProps[]) => {
            const current = params ?? new URLSearchParams()
            const newParams = new URLSearchParams(current.toString())

            props.forEach(({ name, value }) => {
                newParams.set(name, value.toString())
            })

            updateUrl(newParams)
        },
        [params, updateUrl]
    )

    return { param, setParam, clear }
}
