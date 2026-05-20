/**
 * Runs on each cluster worker via IPC. Must stay CommonJS so cluster.js can load it
 * before the Next standalone server starts.
 */
async function runRevalidationFromWorker(payload) {
    const { revalidateTag, revalidatePath } = require('next/cache')

    for (const tag of payload?.tags ?? []) {
        revalidateTag(tag)
    }

    for (const path of payload?.paths ?? []) {
        revalidatePath(path, 'page')
    }
}

module.exports = { runRevalidationFromWorker }
