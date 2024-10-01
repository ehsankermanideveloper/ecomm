import { Product } from '@/components/product/type'
import api from '@/lib/api'

export default async (id: string, slug: string): Promise<Product> => {
    return await api(`/market/product/${id}/${slug}`)
}
