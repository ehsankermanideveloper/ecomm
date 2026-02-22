const isProd = process.env.NEXT_PUBLIC_ENV === 'production'

export async function GET() {
    
    const production = `User-agent: *
Allow: /
Disallow: /?fbclid=
Disallow: /?_rsc=
Disallow: /?action=
Disallow: /?route=
Disallow: /*/checkout/*
Disallow: /*/cart/*
Disallow: /*/dashboard/*
Disallow: /*/category-mobile/*


Sitemap: https://4sough.com/sitemap_index.xml
    `

    const other=`User-agent: *
Disallow: /
Disallow: /*/category-mobile/*
`

    const content = isProd ? production: other;

    return new Response(content, {
        headers: {
            'Content-Type': 'text/plain',
        },
    })
}
