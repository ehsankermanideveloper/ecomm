import ContainerPrimary from '@/components/containers/primary'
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
        <ContainerPrimary className="relative flex flex-col lg:gap-8">
            <Header mobile mobileMenu />
            <Search />
        </ContainerPrimary>
    )
}
