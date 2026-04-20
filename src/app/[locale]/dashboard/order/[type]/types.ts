import { ResultOrder } from '@/queries/order/type'

/**
 * Props for the Orders Page component
 */
export interface OrdersPageProps {
    orders: ResultOrder[]
    isLoading: boolean
    hasError: boolean
    hasOrders: boolean
    totalPages: number
    currentPage: number
    isReturnedOrder: boolean
    onShopNow: () => void
    onRetry: () => void
    onPageChange: (page: number) => void
    // Search props
    searchValue: string
    onSearchChange: (value: string) => void
    clearSearch: () => void
}
