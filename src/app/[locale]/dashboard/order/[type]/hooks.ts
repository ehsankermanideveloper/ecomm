import useLoading from '@/hooks/useLoading'
import { ResultOrder } from '@/queries/order/type'
import useOrderList, { OrderTabEnum } from '@/queries/order/useOrderCount'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useCallback, useEffect, useState, useRef } from 'react'

/**
 * Hook for fetching and managing order list data
 * @param type - The order type tab (e.g., 'active', 'delivered', 'returned')
 * @param page - Current page number for pagination
 * @param searchQuery - Search query string for filtering orders
 */
export const useOrderListData = (
    type: string,
    page: number,
    searchQuery?: string
) => {
    const { orders } = useOrderList(type as string, page, searchQuery)
    const ordersData = orders?.data
    const refetch = orders?.refetch

    // Extract data from orders query result
    const isLoading = orders?.isLoading ?? false
    const isError = orders?.isError ?? false
    const hasOrders = (ordersData?.pagination?.total ?? 0) > 0
    const totalPages = ordersData?.pagination?.total
        ? Math.ceil(
              ordersData.pagination.total /
                  (ordersData.pagination.pageSize || 5)
          )
        : 1
    const currentPageOrders = ordersData?.result || []
    const isReturnedOrder = type === OrderTabEnum.RETURNED

    return {
        orders: currentPageOrders,
        isLoading,
        isError,
        hasOrders,
        totalPages,
        isReturnedOrder,
        refetch,
    }
}

/**
 * Hook for managing pagination state
 * @param type - The order type tab (used to reset page when type changes)
 * @param searchQuery - Search query (resets page when search changes)
 */
export const useOrderPagination = (type: string, searchQuery?: string) => {
    const [currentPage, setCurrentPage] = useState(1)

    // Reset to page 1 when type or search query changes
    useEffect(() => {
        setCurrentPage(1)
    }, [type, searchQuery])

    const handlePageChange = useCallback((page: number) => {
        setCurrentPage(page)
        // Scroll to top when page changes
        if (typeof window !== 'undefined') {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }, [])

    return {
        currentPage,
        onPageChange: handlePageChange,
    }
}

/**
 * Hook for managing search query with debouncing and URL sync
 * Uses 'order_q' query param to avoid conflict with main header search
 * @param debounceMs - Debounce delay in milliseconds (default: 300ms)
 */
export const useOrderSearch = (debounceMs: number = 300) => {
    const searchParams = useSearchParams()
    const router = useRouter()
    const pathname = usePathname()
    const debounceRef = useRef<NodeJS.Timeout | null>(null)

    // Use 'order_q' instead of 'q' to avoid conflict with main header search
    const QUERY_PARAM = 'order_q'

    // Get initial search query from URL
    const initialQuery = searchParams.get(QUERY_PARAM) || ''
    const [inputValue, setInputValue] = useState(initialQuery)
    const [debouncedQuery, setDebouncedQuery] = useState(initialQuery)

    // Update URL when debounced query changes
    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString())

        if (debouncedQuery) {
            params.set(QUERY_PARAM, debouncedQuery)
        } else {
            params.delete(QUERY_PARAM)
        }

        const newUrl = params.toString()
            ? `${pathname}?${params.toString()}`
            : pathname

        // Use replace to avoid adding to history stack
        router.replace(newUrl, { scroll: false })
    }, [debouncedQuery, pathname, router, searchParams])

    // Handle input change with debouncing
    const handleSearchChange = useCallback(
        (value: string) => {
            setInputValue(value)

            // Clear previous timeout
            if (debounceRef.current) {
                clearTimeout(debounceRef.current)
            }

            // Set new timeout
            debounceRef.current = setTimeout(() => {
                setDebouncedQuery(value)
            }, debounceMs)
        },
        [debounceMs]
    )

    // Clear search
    const clearSearch = useCallback(() => {
        setInputValue('')
        setDebouncedQuery('')
    }, [])

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current)
            }
        }
    }, [])

    return {
        inputValue,
        debouncedQuery,
        onSearchChange: handleSearchChange,
        clearSearch,
    }
}

/**
 * Hook for managing loading state
 * @param isLoading - Loading state from data fetch
 */
export const useOrdersLoading = (isLoading: boolean) => {
    const { setLoading } = useLoading()

    useEffect(() => {
        setLoading(isLoading)
    }, [isLoading, setLoading])
}

/**
 * Hook for common order page actions
 */
export const useOrderActions = (
    refetch?: () => void,
    currentPageOrders?: ResultOrder[]
) => {
    const router = useRouter()

    const handleShopNow = useCallback(() => {
        router.push('/search')
    }, [router])

    const handleRetry = useCallback(() => {
        refetch?.()
    }, [refetch])

    return {
        handleShopNow,
        handleRetry,
    }
}
