import SearchPage from '@/components/searchPage'

const SITE_ORIGIN = 'https://4sough.com'

export async function generateMetadata({
    params,
}: {
    params: { slug: string; locale: string }
}) {
    return {
        robots: {
            follow: process.env.NEXT_PUBLIC_SITE_URL === SITE_ORIGIN,
            index: process.env.NEXT_PUBLIC_SITE_URL === SITE_ORIGIN,
        },
    }
}

export default async function Page({
    params,
}: {
    params: { slug: string; locale: string }
}) {
    return <SearchPage />
}
