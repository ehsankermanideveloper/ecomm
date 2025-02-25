import Header from '@/components/headers/header'
import Search from '@/components/searchPage'

export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../messages/${params.locale}.json`)

    return {
        title: t['search'],
    }
}

export default function SearchPage() {
    return (
        <>
            <Header mobile mobileMenu  />
            <Search />
        </>
    )
}
