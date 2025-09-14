import { Product } from '@/components/product/type'
import fetchWithAuthWithoutTranslate from '../fetchWithAuth/fetchWithAuth&WithoutTranslate'

export default async (id: string, slug: string): Promise<Product> =>
    await fetchWithAuthWithoutTranslate(
        `/v1/market/related-product/${id}/${slug}`
    ).then((r) => r.json())
