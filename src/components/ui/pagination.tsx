import * as React from 'react'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { ArrowLeft, ArrowRight } from 'iconsax-react'

interface PaginationProps {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
    className?: string
    siblingCount?: number
    boundaryCount?: number
}

/**
 * Pagination Component - Custom styled pagination with DS color scheme
 *
 * Features:
 * - Page numbers centered with prev/next buttons on sides
 * - Custom styling with DS-Grayscale and DS-Base colors
 * - Supports ellipsis for large page ranges
 * - Fully accessible with ARIA labels
 * - Internationalized with next-intl
 */
const Pagination = React.forwardRef<HTMLDivElement, PaginationProps>(
    (
        {
            currentPage,
            totalPages,
            onPageChange,
            className,
            siblingCount = 1,
            boundaryCount = 1,
            ...props
        },
        ref
    ) => {
        const t = useTranslations()

        // Generate pagination range with ellipsis
        const range = React.useMemo(() => {
            const range: (number | string)[] = []

            // Always show first boundaryCount pages
            for (let i = 1; i <= Math.min(boundaryCount, totalPages); i++) {
                range.push(i)
            }

            // Add ellipsis if needed
            if (boundaryCount < totalPages - siblingCount - 1) {
                range.push('...')
            }

            // Show pages around current page
            const start = Math.max(
                boundaryCount + 1,
                currentPage - siblingCount
            )
            const end = Math.min(
                totalPages - boundaryCount,
                currentPage + siblingCount
            )

            for (let i = start; i <= end; i++) {
                range.push(i)
            }

            // Add ellipsis if needed
            if (totalPages - boundaryCount > boundaryCount + siblingCount + 1) {
                range.push('...')
            }

            // Always show last boundaryCount pages
            for (
                let i = Math.max(
                    totalPages - boundaryCount + 1,
                    boundaryCount + 1
                );
                i <= totalPages;
                i++
            ) {
                range.push(i)
            }

            // Remove duplicates
            return range.filter(
                (item, index, self) =>
                    index === self.findIndex((t) => t === item)
            )
        }, [currentPage, totalPages, siblingCount, boundaryCount])

        const handlePageChange = (page: number) => {
            if (page >= 1 && page <= totalPages && page !== currentPage) {
                onPageChange(page)
            }
        }

        return (
            <nav
                ref={ref}
                className={cn(
                    'flex w-full items-center justify-between gap-2',
                    className
                )}
                aria-label="Pagination"
                {...props}
            >
                {/* Previous Button */}
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={cn(
                        'flex items-center gap-2 rounded-[8px] border px-4 py-2 transition-all',
                        'border-grayscale-300 bg-base-white',
                        'text-sm font-[500]',
                        'hover:bg-grayscale-50',
                        'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-base-white'
                    )}
                    aria-label="Previous page"
                >
                    <ArrowRight size={18} />
                    <span>{t('pagination.previous')}</span>
                </button>

                {/* Page Numbers - Centered */}
                <div className="flex items-center gap-1">
                    {range.map((page, index) => {
                        if (page === '...') {
                            return (
                                <span
                                    key={`ellipsis-${index}`}
                                    className="px-3 py-2 text-sm font-[500] text-grayscale-600"
                                >
                                    ...
                                </span>
                            )
                        }

                        const isActive = page === currentPage
                        return (
                            <button
                                key={page}
                                onClick={() => handlePageChange(page as number)}
                                className={cn(
                                    'rounded-[8px] px-3 py-2 text-sm font-[500] transition-all',
                                    isActive
                                        ? 'bg-grayscale-50 text-grayscale-950'
                                        : 'text-grayscale-600 hover:bg-grayscale-50',
                                    'min-w-[40px]'
                                )}
                                aria-current={isActive ? 'page' : undefined}
                                aria-label={`Page ${page}`}
                            >
                                {page}
                            </button>
                        )
                    })}
                </div>

                {/* Next Button */}
                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={cn(
                        'flex items-center gap-2 rounded-[8px] border px-4 py-2 transition-all',
                        'border-grayscale-300 bg-base-white',
                        'text-sm font-[500]',
                        'hover:bg-grayscale-50',
                        'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-base-white'
                    )}
                    aria-label="Next page"
                >
                    <span>{t('pagination.next')}</span>
                    <ArrowLeft size={18} />
                </button>
            </nav>
        )
    }
)
Pagination.displayName = 'Pagination'

export { Pagination }
