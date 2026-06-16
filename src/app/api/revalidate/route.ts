import {
    allProductsRevalidatePayload,
    productRevalidatePayload,
} from '@/lib/revalidate-payloads'
import { runRevalidation } from '@/lib/run-revalidation'
import { NextRequest, NextResponse } from 'next/server'

// Revalidation runs here, inside the route handler's request context, which is
// the only place `revalidateTag` / `revalidatePath` are allowed to run. Because
// the incremental cache is backed by a shared store (see `cache-handler.mjs`),
// a single revalidation propagates to every cluster worker and replica — no IPC
// broadcasting required.
export async function POST(req: NextRequest) {
    try {
        const { type, slug, secret } = await req.json()

        if (secret !== process.env.REVALIDATE_SECRET) {
            return NextResponse.json(
                { success: false, message: 'Invalid secret' },
                { status: 401 }
            )
        }

        if (type === 'all') {
            await runRevalidation(allProductsRevalidatePayload())
            return NextResponse.json({
                success: true,
                revalidated: 'all-products',
            })
        }

        if (type === 'product' && slug) {
            await runRevalidation(productRevalidatePayload(slug))
            return NextResponse.json({
                success: true,
                revalidated: slug,
            })
        }

        return NextResponse.json(
            { success: false, message: 'Invalid payload' },
            { status: 400 }
        )
    } catch (e) {
        const message = e instanceof Error ? e.message : 'Revalidation failed'
        return NextResponse.json(
            { success: false, error: message },
            { status: 500 }
        )
    }
}
