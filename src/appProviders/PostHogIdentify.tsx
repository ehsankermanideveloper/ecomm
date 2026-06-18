'use client'

import { useEffect } from 'react'
import posthog from 'posthog-js'
import useUser from '@/hooks/useUser'

export default function PostHogIdentify() {
    const { user, isLoggedIn } = useUser()

    useEffect(() => {
        if (typeof window === 'undefined' || !posthog.__loaded) return

        if (isLoggedIn && user?.id) {
            posthog.identify(user.id, {
                phone: user.phone || undefined,
                email: user.email || undefined,
                firstName: user.firstName || undefined,
                lastName: user.lastName || undefined,
                id: user.id || undefined,
            })
        } else if (!isLoggedIn) {
            posthog.reset()
        }
    }, [isLoggedIn, user?.id])

    return null
}
