import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type AvailablePaymentMethodTranslation = {
    name: string
    description: string
}

export type AvailablePaymentMethodItem = {
    id: string
    handlerName: string
    name: string
    description: string
    iconLink: string | null
    isCurrentOrderMethod: boolean
    isAvailable: boolean
    translations: Record<
        string,
        { name: string; description: string }
    >
}

export type AvailablePaymentMethodsResult = {
    items: AvailablePaymentMethodItem[]
}

const NORMALIZE_HANDLER: Record<string, string> = {
    ON_DELIVERY: 'CASH_ON_DELIVERY',
}

function normalizeHandlerName(handlerName: string): string {
    return NORMALIZE_HANDLER[handlerName] ?? handlerName
}

/**
 * API: GET /v1/orders/available-payment-methods/{orderCode}
 * Returns payment methods available for changing on the order (excluding current, with translations).
 * ON_DELIVERY from API is normalized to CASH_ON_DELIVERY.
 */
export default function useAvailablePaymentMethods(orderCode: string, enabled: boolean) {
    const { data, isPending, error } = useQuery({
        queryKey: ['availablePaymentMethods', orderCode],
        enabled: Boolean(orderCode && enabled),
        queryFn: async (): Promise<Response<AvailablePaymentMethodsResult>> =>
            fetchWithAuth(
                `/v1/orders/available-payment-methods/${orderCode}`
            ).then((r) => r.json()),
    })

    const rawItems = data?.result?.items ?? []
    const items = rawItems.map((item) => ({
        ...item,
        handlerName: normalizeHandlerName(item.handlerName),
    }))

    return {
        items,
        isLoading: isPending,
        error,
        success: data?.success,
    }
}
