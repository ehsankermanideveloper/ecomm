const cluster = require('node:cluster')
const { existsSync } = require('node:fs')
const { availableParallelism } = require('node:os')
const path = require('node:path')

const requestedWorkers = Number(
  process.env.WEB_CONCURRENCY ||
    process.env.CLUSTER_WORKERS ||
    availableParallelism()
)

const workerCount =
  Number.isInteger(requestedWorkers) && requestedWorkers > 0
    ? requestedWorkers
    : 1

// Resolve the standalone server entrypoint.
//   - In the Docker image the Dockerfile flattens `.next/standalone` into the
//     working directory, so `server.js` sits next to this file.
//   - In local `pnpm start` the project root still contains `.next/standalone/server.js`.
const candidatePaths = [
  path.join(__dirname, 'server.js'),
  path.join(__dirname, '.next', 'standalone', 'server.js'),
]

const standaloneServerPath = candidatePaths.find((candidate) =>
  existsSync(candidate)
)

if (!standaloneServerPath) {
  console.error(
    `[cluster] Standalone Next.js server not found. Looked in:\n  - ${candidatePaths.join(
      '\n  - '
    )}\nDid you run "next build" with output: "standalone"?`
  )
  process.exit(1)
}

const { runRevalidationFromWorker } = require('./revalidate-workers.cjs')

/** @type {Map<string, { requesterId: number, acks: number, expected: number, workerCount: number }>} */
const pendingRevalidates = new Map()

if (cluster.isPrimary) {
  let isShuttingDown = false

  console.log(`[cluster] Starting ${workerCount} workers (pid=${process.pid})`)

  for (let i = 0; i < workerCount; i++) {
    cluster.fork()
  }

  cluster.on('message', (worker, message) => {
    if (!message || typeof message !== 'object') return

    if (message.type === 'REVALIDATE_REQUEST') {
      const workers = Object.values(cluster.workers || {}).filter(Boolean)
      const expected = workers.length

      if (expected === 0) {
        worker.send({
          type: 'REVALIDATE_ERROR',
          requestId: message.requestId,
          error: 'No cluster workers available',
        })
        return
      }

      pendingRevalidates.set(message.requestId, {
        requesterId: worker.id,
        acks: 0,
        expected,
        workerCount: expected,
      })

      for (const w of workers) {
        w.send({
          type: 'REVALIDATE_EXECUTE',
          requestId: message.requestId,
          payload: message.payload,
        })
      }
      return
    }

    if (message.type === 'REVALIDATE_ACK') {
      const pending = pendingRevalidates.get(message.requestId)
      if (!pending) return

      pending.acks += 1

      if (pending.acks >= pending.expected) {
        pendingRevalidates.delete(message.requestId)
        const requester = cluster.workers[pending.requesterId]
        requester?.send({
          type: 'REVALIDATE_COMPLETE',
          requestId: message.requestId,
          workerCount: pending.workerCount,
        })
      }
    }
  })

  cluster.on('exit', (worker, code, signal) => {
    if (isShuttingDown) return

    console.error(
      `[cluster] Worker ${worker.process.pid} died (code=${code}, signal=${signal}). Restarting...`
    )
    cluster.fork()
  })

  const shutdown = (signal) => {
    if (isShuttingDown) return
    isShuttingDown = true

    console.log(`[cluster] Received ${signal}, shutting down workers...`)

    const workers = Object.values(cluster.workers || {})
    if (workers.length === 0) {
      process.exit(0)
      return
    }

    let remaining = workers.length
    const force = setTimeout(() => {
      console.warn('[cluster] Forcing exit after 10s grace period')
      process.exit(1)
    }, 10_000)
    // Allow Node to exit even if the timer is still pending.
    force.unref()

    cluster.on('exit', () => {
      remaining -= 1
      if (remaining <= 0) {
        clearTimeout(force)
        process.exit(0)
      }
    })

    for (const worker of workers) {
      try {
        worker.process.kill(signal)
      } catch {
        // worker may already be dead, ignore
      }
    }
  }

  process.on('SIGINT', () => shutdown('SIGINT'))
  process.on('SIGTERM', () => shutdown('SIGTERM'))
} else {
  process.on('message', async (message) => {
    if (!message || message.type !== 'REVALIDATE_EXECUTE') return

    try {
      await runRevalidationFromWorker(message.payload)
      if (process.send) {
        process.send({
          type: 'REVALIDATE_ACK',
          requestId: message.requestId,
        })
      }
    } catch (error) {
      console.error(
        `[cluster] Revalidate failed on worker ${process.pid}:`,
        error
      )
      if (process.send) {
        process.send({
          type: 'REVALIDATE_ACK',
          requestId: message.requestId,
        })
      }
    }
  })

  require(standaloneServerPath)
}
