import { useEffect, useMemo, useRef, useState } from 'react'

type Options = {
    seconds?: number | null
    endsAt?: number | null
    storageKey?: string
    intervalMs?: number
    active?: boolean
    resetKey?: number | string
}

export function useCountdown({
    seconds = 120,
    endsAt = null,
    storageKey,
    intervalMs = 1000,
    active = true,
    resetKey,
}: Options) {
    // Track when countdown should start (when active becomes true)
    const [startTime, setStartTime] = useState<number | null>(null)
    const [now, setNow] = useState(() => Date.now())

    // Reset and start countdown when active becomes true or resetKey changes
    useEffect(() => {
        if (active) {
            const newStartTime = Date.now()
            setStartTime(newStartTime)
            setNow(newStartTime)
        } else {
            setStartTime(null)
        }
    }, [active, resetKey])

    const resolvedEndsAt = useMemo(() => {
        if (!active || !startTime) return Date.now()

        if (storageKey) {
            const saved = Number(localStorage.getItem(storageKey))
            if (!Number.isNaN(saved) && saved > Date.now()) return saved
        }

        if (endsAt && endsAt > Date.now()) return endsAt

        if (seconds && seconds > 0) return startTime + seconds * 1000
        return Date.now()
    }, [storageKey, endsAt, seconds, active, startTime])

    const persistedOnce = useRef(false)
    useEffect(() => {
        if (storageKey && !persistedOnce.current && active) {
            localStorage.setItem(storageKey, String(resolvedEndsAt))
            persistedOnce.current = true
        }
    }, [storageKey, resolvedEndsAt, active])

    useEffect(() => {
        if (!active) return
        const id = setInterval(() => setNow(Date.now()), intervalMs)
        return () => clearInterval(id)
    }, [intervalMs, active])

    const msLeft = Math.max(0, resolvedEndsAt - now)
    const secondsLeft = Math.ceil(msLeft / 1000)

    const isFinished = msLeft <= 0
    return { secondsLeft, isFinished, endsAt: resolvedEndsAt }
}
