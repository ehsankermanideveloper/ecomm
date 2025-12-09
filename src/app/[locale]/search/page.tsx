import SearchPage from "@/components/searchPage";


export default async function Page({
    params,
}: {
    params: { slug: string; locale: string }
}) {
    return <SearchPage />
}
