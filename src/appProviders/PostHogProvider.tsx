'use client'

import { useEffect } from 'react'
import posthog from 'posthog-js'

export default function PostHogProvider({
    children,
}: {
    children: React.ReactNode
}) {
    useEffect(() => {
        if (typeof window !== 'undefined') {
            posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
                api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
                defaults: '2026-01-30',
                person_profiles: 'identified_only',
            })
        }
    }, [])

    return <>{children}</>
}
