'use client'

import { useParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import { useMemo } from 'react'
import {
    useOrderListData,
    useOrderPagination,
    useOrdersLoading,
    useOrderActions,
    useOrderSearch,
} from './hooks'
import { OrdersPageProps } from './types'

/**
 * Responsive Orders Page Component
 * Conditionally renders desktop or mobile layout based on screen size
 * Lazy loads both components for better initial load performance
 */
// Lazy load desktop and mobile components with SSR disabled for client-side only rendering
const DesktopOrdersPage = dynamic(
    () => import('../_components/desktop').then((mod) => mod.DesktopOrdersPage),
    {
        ssr: false,
    }
)

const MobileOrdersPage = dynamic(
    () => import('../_components/mobile').then((mod) => mod.MobileOrdersPage),
    {
        ssr: false,
    }
)

export default function OrderSlug() {
    const { type } = useParams()

    // Search management with debouncing and URL sync
    const { inputValue, debouncedQuery, onSearchChange, clearSearch } =
        useOrderSearch()

    // Pagination management (resets when search changes)
    const { currentPage, onPageChange } = useOrderPagination(
        type as string,
        debouncedQuery
    )

    // Fetch orders data with search query
    const {
        orders,
        isLoading,
        isError,
        hasOrders,
        totalPages,
        isReturnedOrder,
        refetch,
    } = useOrderListData(type as string, currentPage, debouncedQuery)

    // Set global loading state
    useOrdersLoading(isLoading)

    // Common actions
    const { handleShopNow, handleRetry } = useOrderActions(refetch)

    // Prepare props for both layouts with useMemo to prevent unnecessary re-renders
    const pageProps = useMemo<OrdersPageProps>(
        () => ({
            orders,
            isLoading,
            hasError: isError,
            hasOrders,
            totalPages,
            currentPage,
            isReturnedOrder,
            onShopNow: handleShopNow,
            onRetry: handleRetry,
            onPageChange,
            // Search props
            searchValue: inputValue,
            onSearchChange,
            clearSearch,
        }),
        [
            orders,
            isLoading,
            isError,
            hasOrders,
            totalPages,
            currentPage,
            isReturnedOrder,
            handleShopNow,
            handleRetry,
            onPageChange,
            inputValue,
            onSearchChange,
            clearSearch,
        ]
    )

    return (
        <>
            {/* Mobile/Tablet Layout - Visible on screens smaller than lg */}
            <div className="w-full lg:hidden">
                <MobileOrdersPage {...pageProps} />
            </div>

            {/* Desktop Layout - Visible on lg screens and larger */}
            <div className="hidden w-full lg:block">
                <DesktopOrdersPage {...pageProps} />
            </div>
        </>
    )
}
