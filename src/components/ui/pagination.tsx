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
        // هدف: نمایش صحیح مثل 1 2 3 ... 10 یا 1 ... 5 6 7 ... 10
        const range = React.useMemo(() => {
            const result: (number | string)[] = []

            // مرز چپ: اولین boundaryCount صفحه
            const leftEnd = Math.min(boundaryCount, totalPages)
            // مرز راست: آخرین boundaryCount صفحه
            const rightStart = Math.max(1, totalPages - boundaryCount + 1)
            // بازه اطراف صفحه فعلی
            const middleStart = Math.max(1, currentPage - siblingCount)
            const middleEnd = Math.min(totalPages, currentPage + siblingCount)

            // مجموعه تمام شماره‌هایی که باید نشان داده شوند (یکتا و مرتب)
            const pageSet = new Set<number>()
            for (let i = 1; i <= leftEnd; i++) pageSet.add(i)
            for (let i = rightStart; i <= totalPages; i++) pageSet.add(i)
            for (let i = middleStart; i <= middleEnd; i++) pageSet.add(i)
            const pages = Array.from(pageSet).sort((a, b) => a - b)

            // ساخت خروجی و قرار دادن "..." فقط در فاصله‌ها
            for (let i = 0; i < pages.length; i++) {
                if (i > 0 && pages[i]! - pages[i - 1]! > 1) {
                    result.push('...')
                }
                result.push(pages[i]!)
            }

            return result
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
                     <span className="hidden md:inline">{t('pagination.previous')}</span>
                 </button>

                 {/* Page Numbers - Centered */}
                 <div className="flex-1 flex justify-center">
                     {/* لیست صفحات برای md */}
                     <div className="hidden md:flex items-center gap-1">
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
                     {/* نمایش ساده برای sm */}
                     <div className="md:hidden flex items-center text-sm font-[500] text-grayscale-600">
                         {currentPage} / {totalPages}
                     </div>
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
                     <span className="hidden md:inline">{t('pagination.next')}</span>
                     <ArrowLeft size={18} />
                 </button>
            </nav>
        )
    }
)
Pagination.displayName = 'Pagination'

export { Pagination }
