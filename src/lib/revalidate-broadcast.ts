import cluster from 'node:cluster'
import { randomUUID } from 'node:crypto'
import type { RevalidatePayload } from './revalidate-payloads'
import { runRevalidation } from './run-revalidation'

const BROADCAST_TIMEOUT_MS = 15_000

type RevalidateCompleteMessage = {
    type: 'REVALIDATE_COMPLETE'
    requestId: string
    workerCount: number
}

type RevalidateErrorMessage = {
    type: 'REVALIDATE_ERROR'
    requestId: string
    error: string
}

type ClusterMessage = RevalidateCompleteMessage | RevalidateErrorMessage

export async function broadcastRevalidation(
    payload: RevalidatePayload
): Promise<{ workerCount: number }> {
    if (!cluster.isWorker || typeof process.send !== 'function') {
        await runRevalidation(payload)
        return { workerCount: 1 }
    }

    const requestId = randomUUID()

    return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
            cleanup()
            reject(new Error('Revalidate broadcast timed out'))
        }, BROADCAST_TIMEOUT_MS)

        const onMessage = (message: ClusterMessage) => {
            if (!message || message.requestId !== requestId) return

            if (message.type === 'REVALIDATE_COMPLETE') {
                cleanup()
                resolve({ workerCount: message.workerCount })
                return
            }

            if (message.type === 'REVALIDATE_ERROR') {
                cleanup()
                reject(new Error(message.error))
            }
        }

        const cleanup = () => {
            clearTimeout(timeout)
            process.off('message', onMessage)
        }

        process.on('message', onMessage)
        if (process.send)
            process?.send({ type: 'REVALIDATE_REQUEST', requestId, payload })
    })
}
