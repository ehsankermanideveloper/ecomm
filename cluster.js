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

if (cluster.isPrimary) {
  let isShuttingDown = false

  console.log(`[cluster] Starting ${workerCount} workers (pid=${process.pid})`)

  for (let i = 0; i < workerCount; i++) {
    cluster.fork()
  }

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
  require(standaloneServerPath)
}
