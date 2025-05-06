import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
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
    return await fetchWithAuth(`/v1/reviews/rating/${productInstanceSlug}`).then(
        (r) => r.json()
    )
}
