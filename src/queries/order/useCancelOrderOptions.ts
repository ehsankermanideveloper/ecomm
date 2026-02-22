import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

// ============================================================================
// Types
// ============================================================================

export interface CancelOrderPaymentMethod {
    id: string // UUID
    title: string
    iconLink: string
    type: string
    needsBankAccountDetails: boolean
}

export interface CancelOrderReason {
    id: string // UUID
    value: string
    order: number
}

export interface CancelOrderOptionsResponse {
    success: boolean
    snackbar: {
        type: string
        message: Record<string, unknown>
    }
    result: {
        paymentMethods: CancelOrderPaymentMethod[]
        reasons: CancelOrderReason[]
    }
}

// ============================================================================
// Hook
// ============================================================================

/**
 * Hook for fetching cancellation options for an order
 */
const useCancelOrderOptions = (orderCode: string, enabled: boolean = true) => {
    const { data, isLoading, error, refetch } =
        useQuery<CancelOrderOptionsResponse>({
            queryKey: ['cancelOrderOptions', orderCode],
            queryFn: async () => {
                const response = await fetchWithAuth(
                    `/v1/orders/cancellation/${orderCode}/options`
                )
                return response.json()
            },
            enabled: !!orderCode && enabled,
        })

    return {
        options: data?.result || null,
        loading: isLoading,
        error,
        refetch,
    }
}

export default useCancelOrderOptions
