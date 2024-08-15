import api from '@/lib/api'
type Data = {
    success: boolean
    result: {
        avg: number
        total: number
        ratings: {
            rate: number
            count: number
            percent: number
        }[]
    }
}

export default async (productInstanceSlug: string): Promise<Data> => {
    return await api(`/reviews/rating/${productInstanceSlug}`)
}
