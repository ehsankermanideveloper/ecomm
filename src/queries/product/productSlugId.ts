import { ProductResult } from '@/components/product/type'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async function productSlugId(
    id: string,
    slug: string
): Promise<ProductResult> {
    return await fetchWithAuth(`/v1/market/product/${id}/${slug}`).then((r) =>
        r.json()
    )
}
