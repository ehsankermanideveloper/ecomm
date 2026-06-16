// Shared incremental cache handler for clustered / multi-instance deployments.
//
// Why: in cluster mode (and across multiple pods) every Next.js worker keeps its
// own in-process cache. The default file-system cache is therefore NOT shared,
// so a `revalidateTag` / `revalidatePath` executed in one worker never reaches
// the others. Backing the cache with Redis makes a single revalidation in any
// request context propagate to all workers and all replicas instantly.
//
// When REDIS_URL is not set (e.g. during `next build` or local dev) we silently
// fall back to an in-memory LRU cache so the app keeps working.

import { CacheHandler } from '@neshca/cache-handler'
import createLruHandler from '@neshca/cache-handler/local-lru'
import createRedisHandler from '@neshca/cache-handler/redis-strings'
import { createClient } from 'redis'

CacheHandler.onCreation(async ({ buildId }) => {
    const localHandler = createLruHandler()

    if (!process.env.REDIS_URL) {
        return { handlers: [localHandler] }
    }

    try {
        const client = createClient({
            url: process.env.REDIS_URL,
            socket: {
                // Keep retrying with a capped backoff instead of throwing on a
                // transient Redis outage.
                reconnectStrategy: (retries) => Math.min(retries * 100, 3000),
            },
        })

        client.on('error', (err) => {
            console.error(
                '[cache-handler] Redis client error:',
                err instanceof Error ? err.message : err
            )
        })

        await client.connect()

        const redisHandler = await createRedisHandler({
            client,
            // Scope keys by buildId so a new deployment never reads stale entries
            // written by a previous build.
            keyPrefix: `${process.env.REDIS_KEY_PREFIX ?? 'nextcache'}:${
                buildId ?? 'dev'
            }:`,
            timeoutMs: 5000,
        })

        // Redis first (shared, authoritative), local LRU as a fast fallback.
        return { handlers: [redisHandler, localHandler] }
    } catch (err) {
        console.error(
            '[cache-handler] Falling back to in-memory cache. Redis unavailable:',
            err instanceof Error ? err.message : err
        )
        return { handlers: [localHandler] }
    }
})

export default CacheHandler
