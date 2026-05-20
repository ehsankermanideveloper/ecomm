import { revalidatePath, revalidateTag } from 'next/cache'
import type { RevalidatePayload } from './revalidate-payloads'

export async function runRevalidation(payload: RevalidatePayload) {
    for (const tag of payload.tags ?? []) {
        revalidateTag(tag)
    }

    for (const path of payload.paths ?? []) {
        revalidatePath(path, 'page')
    }
}
