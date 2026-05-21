// app/sitemaps/images/[slug]/route.ts

import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
    const response = await fetchWithAuth(
        process.env.NEXT_PUBLIC_HTML_SITEMAP_CATEGORIES_URL!
    )

    const xml = await response?.text()

    return new NextResponse(xml, {
        headers: {
            'Content-Type': 'text/html',
        },
    })
}
