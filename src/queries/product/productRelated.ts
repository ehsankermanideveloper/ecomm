import { Product } from '@/components/product/type'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async (id: string, slug: string): Promise<Product> =>
    await fetchWithAuth(`/market/related-product/${id}/${slug}`).then((r) =>
        r.json()
    )
