import ContainerPrimary from '@/components/containers/primary'
import SearchClientWrapper from './_components/SearchClientWrapper'
import { fetchInitialSearch, searchQueryKey } from './_queries/search'
import { QueryClient } from '@tanstack/react-query'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'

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
    const queryClient = new QueryClient()

    if (q) {
        await queryClient.prefetchQuery({
            queryKey: searchQueryKey(q, params.locale),
            queryFn: () => fetchInitialSearch({ q, locale: params.locale }),
        })
    }

    return (
        <ContainerPrimary>
            <HydrationBoundary state={dehydrate(queryClient)}>
                <SearchClientWrapper q={q || ''} locale={params.locale} />
            </HydrationBoundary>
        </ContainerPrimary>
    )
}
