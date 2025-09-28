'use client'

import dynamic from 'next/dynamic'

// export async function generateMetadata({
//     params,
// }: {
//     params: { locale: string }
// }) {
//     const t = await import(`../../../../messages/${params.locale}.json`)


//     return {
//         title: t['search'],
//     }
// }

export default function Page() {
    const SearchPage = dynamic(
        () => import('@/components/searchPage/SearchPage')
    )
    return <SearchPage />
}
