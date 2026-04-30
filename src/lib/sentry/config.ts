const ALLOWED_ENVS = new Set(['production', 'stage'])

/** Sentry runs only when `NEXT_PUBLIC_ENV` is production or stage and DSN is set. Set `NEXT_PUBLIC_SENTRY_ENABLED=false` to force off. */
export function isSentryEnabled(): boolean {
    if (process.env.NEXT_PUBLIC_SENTRY_ENABLED === 'false') {
        return false
    }
    const env = process.env.NEXT_PUBLIC_ENV
    if (!env || !ALLOWED_ENVS.has(env)) {
        return false
    }
    return Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN?.trim())
}

export function baseSentryOptions() {
    return {
        dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
        environment: process.env.NEXT_PUBLIC_ENV,
        tracesSampleRate:
            process.env.NEXT_PUBLIC_ENV === 'production' ? 0.1 : 0.25,
    }
}
