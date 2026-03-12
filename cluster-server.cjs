const cluster = require('node:cluster')
const { existsSync } = require('node:fs')
const { availableParallelism } = require('node:os')
const path = require('node:path')

const requestedWorkers = Number(
    process.env.WEB_CONCURRENCY ||
        process.env.CLUSTER_WORKERS ||
        availableParallelism()
)

const workerCount = Number.isInteger(requestedWorkers) && requestedWorkers > 0
    ? requestedWorkers
    : 1

const standaloneServerPath = path.join(__dirname, '.next', 'standalone', 'server.js')

if (!existsSync(standaloneServerPath)) {
    console.error(
        'Standalone Next.js server was not found. Run "pnpm build" before "pnpm start".'
    )
    process.exit(1)
}

if (cluster.isPrimary) {
    let isShuttingDown = false

    console.log(`[cluster] Starting ${workerCount} Next.js workers`)

    for (let index = 0; index < workerCount; index += 1) {
        cluster.fork()
    }

    cluster.on('exit', (worker, code, signal) => {
        if (isShuttingDown) {
            return
        }

        console.error(
            `[cluster] Worker ${worker.process.pid} exited (code=${code ?? 'null'}, signal=${signal ?? 'null'}). Restarting...`
        )
        cluster.fork()
    })

    const shutdown = (signal) => {
        if (isShuttingDown) {
            return
        }

        isShuttingDown = true
        console.log(`[cluster] Received ${signal}. Shutting down workers...`)

        for (const id of Object.keys(cluster.workers)) {
            cluster.workers[id]?.process.kill(signal)
        }
    }

    process.on('SIGINT', () => shutdown('SIGINT'))
    process.on('SIGTERM', () => shutdown('SIGTERM'))
} else {
    require(standaloneServerPath)
}
