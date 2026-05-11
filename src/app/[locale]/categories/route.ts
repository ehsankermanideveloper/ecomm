// app/sitemaps/images/[slug]/route.ts

import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
    const response = await fetch(
        `http://192.168.2.119:8081/api/v1/storages/public/?fileKey=sitemaps/fa/html-sitemap.html`
    )

    const xml = await response?.text()

    return new NextResponse(xml, {
        headers: {
            'Content-Type': 'text/html',
        },
    })
}
