import { storeAbout, storeProducts } from '../_api'
import StorePage from '../_components/storePage'

interface IShopPage {
    params: { storeSlug: string }
}

export default async function ShopPage({ params }: IShopPage) {
    const { storeSlug } = params

    const { result: about } = await storeAbout(storeSlug)

    const data = await storeProducts({ storeId: about?.id })

    return <StorePage products={data} storeId={about?.id} />
}
