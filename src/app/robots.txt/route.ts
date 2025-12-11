export async function GET() {
    const isProd = process.env.NEXT_PUBLIC_ENV === 'production'

    const content = isProd
        ? `User-agent: *
Allow: /
Disallow: /?fbclid=
Disallow: /?_rsc=
Disallow: /?action=
Disallow: /?route=

Sitemap: https://4sough.com/sitemap_index.xml`
        : `User-agent: *
Disallow: /`

    return new Response(content, {
        headers: {
            'Content-Type': 'text/plain',
        },
    })
}
