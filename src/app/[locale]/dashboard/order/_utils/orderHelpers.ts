import { OrderItems } from '@/queries/order/type'

/**
 * Get product image from order item
 * Tries to get from productInstance.gallery first, then product.galleries, then fallback
 */
export const getProductImage = (item: OrderItems): string => {
    if (
        item.productInstance?.gallery &&
        item.productInstance.gallery.length > 0
    ) {
        return (
            item.productInstance.gallery[0].file?.link ||
            '/images/product/product-2.png'
        )
    }
    if (item.product?.galleries && item.product.galleries.length > 0) {
        return (
            item.product.galleries[0].file?.link ||
            '/images/product/product-2.png'
        )
    }
    return '/images/product/product-2.png'
}

/**
 * Get product name from order item
 */
export const getProductName = (item: OrderItems): string => {
    return item.productInstance?.title || item.product?.modelName || 'Product'
}

/**
 * Get truncated product name for alt attribute (max 15 characters)
 */
export const getTruncatedProductName = (item: OrderItems): string => {
    const name = getProductName(item)
    return name.length > 15 ? name.slice(0, 15) + '...' : name
}
