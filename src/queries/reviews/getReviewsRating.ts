import api from '@/lib/api'

export default async (productInstanceSlug: string) => {
    return await api(`/reviews/rating/${productInstanceSlug}`)
}
