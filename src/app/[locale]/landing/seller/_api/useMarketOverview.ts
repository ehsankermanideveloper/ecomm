import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'
import { useQuery } from '@tanstack/react-query'

type GetMarketOverviewResult = {
    totalProducts: number
    totalCategories: number
}

const getMarketOverview =
    async (): Promise<Response<GetMarketOverviewResult> | null> => {
        return await fetchWithAuth(`/v1/market/overview`, {
            headers: {
                'Content-Type': 'application/json',
            },
        }).then((r) => r.json())
    }

const useMarketOverview = () => {
    const marketOverview = useQuery({
        queryKey: ['market/overview'],
        queryFn: getMarketOverview,
    })
    return {marketOverview}
}

export default useMarketOverview
