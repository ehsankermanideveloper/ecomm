/**
 * Map status variant to CSS classes for badges
 * Used across order components for consistent styling
 */
export const getVariantBadgeClassName = (variant?: string): string => {
    switch (variant?.toLowerCase()) {
        case 'success':
            return 'rounded-md border-[1px] border-success-200 bg-success-50 text-success-600'
        case 'primary':
            return 'rounded-md border-[1px] border-primary-200 bg-primary-50 text-primary-600'
        case 'warning':
            return 'rounded-md border-[1px] border-warning-200 bg-warning-50 text-warning-600'
        case 'error':
        case 'danger':
            return 'rounded-md border-[1px] border-error-200 bg-error-50 text-error-600'
        default:
            return 'rounded-md border-[1px] border-grayscale-200 bg-grayscale-50 text-grayscale-600'
    }
}

/**
 * Map status variant to CSS classes object (for components using individual classes)
 */
export const getVariantStyles = (
    variant?: string
): {
    className: string
    bgClass: string
    borderClass: string
} => {
    switch (variant?.toLowerCase()) {
        case 'success':
            return {
                className: 'text-success-600',
                bgClass: 'bg-success-50',
                borderClass: 'border-success-200',
            }
        case 'primary':
            return {
                className: 'text-primary-600',
                bgClass: 'bg-primary-50',
                borderClass: 'border-primary-200',
            }
        case 'warning':
            return {
                className: 'text-warning-600',
                bgClass: 'bg-warning-50',
                borderClass: 'border-warning-200',
            }
        case 'error':
        case 'danger':
            return {
                className: 'text-error-600',
                bgClass: 'bg-error-50',
                borderClass: 'border-error-200',
            }
        default:
            return {
                className: 'text-grayscale-600',
                bgClass: 'bg-grayscale-50',
                borderClass: 'border-grayscale-200',
            }
    }
}
