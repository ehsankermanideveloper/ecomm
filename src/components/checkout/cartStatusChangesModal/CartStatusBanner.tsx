'use client'

import { StatusBanner, StatusBannerVariant } from '@/redux/cart/cartSlice'
import { cn } from '@/lib/utils'
import { AlertTriangle } from 'lucide-react'

const variantStyles: Record<
    StatusBannerVariant,
    { container: string; icon: string; title: string }
> = {
    warning: {
        container: 'border-warning-200 bg-warning-50',
        icon: 'text-warning-600',
        title: 'text-warning-700',
    },
    success: {
        container: 'border-success-200 bg-success-50',
        icon: 'text-success-600',
        title: 'text-success-700',
    },
    error: {
        container: 'border-error-200 bg-error-50',
        icon: 'text-error-600',
        title: 'text-error-700',
    },
    info: {
        container: 'border-primary-200 bg-primary-50',
        icon: 'text-primary-600',
        title: 'text-primary-700',
    },
}

export default function CartStatusBanner({ banner }: { banner: StatusBanner }) {
    const styles = variantStyles[banner.variant] ?? variantStyles.warning

    return (
        <div
            className={cn(
                'flex gap-3 rounded-xl border p-3',
                styles.container
            )}
        >
            <AlertTriangle
                className={cn('mt-0.5 h-5 w-5 shrink-0', styles.icon)}
                aria-hidden
            />
            <div className="min-w-0 space-y-1">
                <p className={cn('text-sm font-semibold', styles.title)}>
                    {banner.title}
                </p>
                <p className="text-sm leading-relaxed text-grayscale-700">
                    {banner.description}
                </p>
            </div>
        </div>
    )
}
