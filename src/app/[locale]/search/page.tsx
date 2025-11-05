import dynamic from 'next/dynamic'

export default function Page() {
    const SearchPage = dynamic(
        () => import('@/components/searchPage/SearchPage')
    )
    return <SearchPage />
}
