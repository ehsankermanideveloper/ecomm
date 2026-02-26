import { useQuery } from '@tanstack/react-query'
import getCountryFetch, {
    CountriesResultType,
} from '../bankTransfer/getCountryFetch'

/**
 * Hook برای دریافت لیست بانک‌های موجود
 * API: GET /v1/orders/available-banks/{orderCode}
 */
const useAvailableBanks = (
    orderCode: string | undefined,
    enabled: boolean = true
) => {
    return useQuery({
        queryKey: ['available-banks', orderCode],
        queryFn: async (): Promise<CountriesResultType[]> => {
            const response = await getCountryFetch(orderCode)
            return response.result || []
        },
        enabled: !!orderCode && enabled, // فقط وقتی کد سفارش موجود باشد و enabled=true کال می‌شود
    })
}

export default useAvailableBanks
