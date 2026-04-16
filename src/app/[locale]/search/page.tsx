import ContainerPrimary from '@/components/containers/primary'
import SearchClientWrapper from './_components/SearchClientWrapper'

export async function generateMetadata({
    params,
    searchParams,
}: {
    params: { slug: string; locale: string }
    searchParams: { q?: string }
}) {
    const q = searchParams.q

    return {
        title: q ? `Search results for ${q}` : 'Search',
        description: q ? `Find products matching ${q}` : 'Search for products',
        robots: {
            follow: process.env.NEXT_PUBLIC_ENV === 'production',
            index: process.env.NEXT_PUBLIC_ENV === 'production',
        },
    }
}

export default async function Page({
    params,
    searchParams,
}: {
    params: { slug: string; locale: string }
    searchParams: { q?: string }
}) {
    const q = searchParams.q

    return (
        <ContainerPrimary>
            <SearchClientWrapper />
        </ContainerPrimary>
    )
}
