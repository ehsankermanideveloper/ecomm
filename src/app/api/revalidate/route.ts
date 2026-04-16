import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'

export async function POST(req: NextRequest) {
    try {
        const { type, slug, secret } = await req.json()

        // Optional security check
        if (secret !== process.env.REVALIDATE_SECRET) {
            return NextResponse.json({ success: false, message: "Invalid secret" }, { status: 401 })
        }

        // Revalidate ALL products
        if (type === 'all') {
            revalidateTag('products')
            return NextResponse.json({ success: true, revalidated: 'all-products' })
        }

        // Revalidate single product by slug
        if (type === 'product' && slug) {
            revalidateTag('products')
            revalidateTag(`product:${slug}`)
            return NextResponse.json({ success: true, revalidated: slug })
        }

        return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 })
    } catch (e) {
        return NextResponse.json({ success: false, error: e }, { status: 500 })
    }
}
