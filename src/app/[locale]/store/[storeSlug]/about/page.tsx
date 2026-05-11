import { storeAbout } from '../../_api'
import AboutPage from '../../_components/aboutPage'

interface IAboutPage {
    params: { storeSlug: string }
}

export default async function ShopAboutPage({ params }: IAboutPage) {
    const { storeSlug } = params
    const { result } = await storeAbout(storeSlug)
    return <AboutPage data={result} storeSlug={storeSlug} />
}
