import { useEffect, useMemo, useRef, useState } from 'react'

type Options = {
    seconds?: number | null
    endsAt?: number | null
    storageKey?: string
    intervalMs?: number
}

export function useCountdown({
    seconds = 120,
    endsAt = null,
    storageKey,
    intervalMs = 1000,
}: Options) {
    const resolvedEndsAt = useMemo(() => {
        if (storageKey) {
            const saved = Number(localStorage.getItem(storageKey))
            if (!Number.isNaN(saved) && saved > Date.now()) return saved
        }

        if (endsAt && endsAt > Date.now()) return endsAt

        if (seconds && seconds > 0) return Date.now() + seconds * 1000
        return Date.now()
    }, [storageKey, endsAt, seconds])

    const persistedOnce = useRef(false)
    useEffect(() => {
        if (storageKey && !persistedOnce.current) {
            localStorage.setItem(storageKey, String(resolvedEndsAt))
            persistedOnce.current = true
        }
    }, [storageKey, resolvedEndsAt])

    const [now, setNow] = useState(() => Date.now())

    useEffect(() => {
        const id = setInterval(() => setNow(Date.now()), intervalMs)
        return () => clearInterval(id)
    }, [intervalMs])

    const msLeft = Math.max(0, resolvedEndsAt - now)
    const secondsLeft = Math.ceil(msLeft / 1000)

    const isFinished = msLeft <= 0
    return { secondsLeft, isFinished, endsAt: resolvedEndsAt }
}
