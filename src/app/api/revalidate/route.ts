import {
    allProductsRevalidatePayload,
    productRevalidatePayload,
} from '@/lib/revalidate-payloads'
import { broadcastRevalidation } from '@/lib/revalidate-broadcast'
import { NextRequest, NextResponse } from 'next/server'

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
            const { workerCount } = await broadcastRevalidation(
                allProductsRevalidatePayload()
            )
            return NextResponse.json({
                success: true,
                revalidated: 'all-products',
                workerCount,
            })
        }

        if (type === 'product' && slug) {
            const { workerCount } = await broadcastRevalidation(
                productRevalidatePayload(slug)
            )
            return NextResponse.json({
                success: true,
                revalidated: slug,
                workerCount,
            })
        }

        return NextResponse.json(
            { success: false, message: 'Invalid payload' },
            { status: 400 }
        )
    } catch (e) {
        const message = e instanceof Error ? e.message : 'Revalidation failed'
        return NextResponse.json({ success: false, error: message }, { status: 500 })
    }
}
