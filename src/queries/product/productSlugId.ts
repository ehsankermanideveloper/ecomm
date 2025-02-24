import { ProductResult } from '@/components/product/type'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async function productSlugId(
    id: string,
    slug: string
): Promise<ProductResult> {
    return await fetchWithAuth(`/market/product/${id}/${slug}`).then((r) =>
        r.json()
    )
}
