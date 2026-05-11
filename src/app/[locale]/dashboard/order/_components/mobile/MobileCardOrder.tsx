import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { OrderItems } from '@/queries/order/type'
import Image from 'next/image'
import { FC, ReactNode, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useTranslations } from 'next-intl'

type Props = {
    header: ReactNode
    isOpen?: boolean
    isVertical?: boolean
    items?: OrderItems[]
}

/**
 * MobileCardOrder - Mobile-specific order items display
 * Shows product images in a horizontal row (max 5), with +N indicator for more
 *
 * @param header - Header element to display above items
 * @param isOpen - Controls whether items are expanded/collapsed
 * @param isVertical - Whether to display items vertically or horizontally
 * @param items - Array of order items to display
 */
const MobileCardOrder: FC<Props> = ({ header, isOpen, isVertical, items }) => {
    const t = useTranslations()
    const [showAllItems, setShowAllItems] = useState(false)

    // Get product image from item
    const getProductImage = (item: OrderItems) => {
        // Try to get image from productInstance.gallery first
        if (
            item.productInstance?.gallery &&
            item.productInstance.gallery.length > 0
        ) {
            return (
                item.productInstance.gallery[0].file?.link ||
                '/images/product/product-2.png'
            )
        }
        // Try to get image from product.galleries
        if (item.product?.galleries && item.product.galleries.length > 0) {
            return (
                item.product.galleries[0].file?.link ||
                '/images/product/product-2.png'
            )
        }
        // Fallback to default image
        return '/images/product/product-2.png'
    }

    // Get product name from item
    const getProductName = (item: OrderItems) => {
        return (
            item.productInstance?.name ||
            item.product?.modelName ||
            t('order-product')
        )
    }

    // Get truncated product name for alt attribute (max 15 characters)
    const getTruncatedProductName = (item: OrderItems) => {
        const name = getProductName(item)
        return name.length > 15 ? name.slice(0, 15) + '...' : name
    }

    // Get store name from item
    const getStoreName = (item: OrderItems) => {
        return item.store?.name || t('order-store')
    }

    // Get price from item
    const getPrice = (item: OrderItems) => {
        return item.productInstance?.formattedPrice
    }

    // Check if we should show only images (when there are multiple items)
    const showOnlyImages = items && items.length > 1

    return (
        <div className="flex flex-col gap-3">
            {header}
            <div
                className={cn(
                    'flex items-center',
                    'max-h-[500px]',
                    isOpen === false && 'max-h-[0px]',
                    'overflow-hidden',
                    isVertical ? 'flex-col items-start gap-3' : 'flex-row'
                )}
            >
                {items && items.length > 0 ? (
                    showOnlyImages ? (
                        // Multiple items: show only images in a horizontal row
                        <div className="flex w-full flex-row gap-2 overflow-x-auto">
                            {(showAllItems ? items : items.slice(0, 5)).map(
                                (item, index) => (
                                    <div
                                        key={item.id || index}
                                        className="flex-shrink-0"
                                    >
                                        <div className="h-full rounded-md bg-grayscale-300 px-2 py-1">
                                             <Image
                   loading="lazy"
                                                className="text-xs"
                                                src={getProductImage(item)}
                                                width={40}
                                                height={56}
                                                alt={getTruncatedProductName(
                                                    item
                                                )}
                                            />
                                        </div>
                                    </div>
                                )
                            )}
                            {/* Show overlay with remaining count if more than 5 items */}
                            {!showAllItems && items.length > 5 && (
                                <div
                                    className="flex flex-shrink-0 items-center justify-center rounded-md px-2 py-1"
                                    style={{
                                        backgroundColor: '#ccc',
                                        width: '56px',
                                        height: '75px',
                                    }}
                                >
                                    <span className="text-[18px] font-bold text-white">
                                        +{items.length - 5}
                                    </span>
                                </div>
                            )}
                        </div>
                    ) : (
                        // Single item: show full details
                        <div className="flex w-full gap-3">
                            <div className="h-full rounded-md bg-grayscale-300 px-3 py-1">
                                 <Image
                   loading="lazy"
                                    className="text-xs"
                                    src={getProductImage(items[0])}
                                    width={50}
                                    height={70}
                                    alt={getTruncatedProductName(items[0])}
                                />
                            </div>
                            <div className="flex flex-1 flex-col gap-2">
                                <span className="text-brand-600 w-full max-w-[330px] text-sm font-semibold">
                                    {getProductName(items[0])}
                                </span>
                                <div className="flex gap-2">
                                    <span className="text-xs text-grayscale-700">
                                        {t('order-store-label')}
                                    </span>
                                    <span className="text-xs text-warning-500 underline">
                                        {getStoreName(items[0])}
                                    </span>
                                </div>
                                <div className="flex items-center gap-5">
                                    <div className="flex items-center gap-1">
                                        <span className="text-xs text-grayscale-700">
                                            {t('order-quantity-label')}
                                        </span>
                                        <span className="text-xs text-grayscale-950">
                                            {items[0].qty || 1}
                                        </span>
                                    </div>
                                </div>
                                <ShowPrice
                                    price={getPrice(items[0])}
                                    className="text-base font-bold text-grayscale-950"
                                />
                            </div>
                        </div>
                    )
                ) : (
                    <div className="flex w-full items-center justify-center py-4">
                        <span className="text-sm text-grayscale-700">
                            {t('order-no-items')}
                        </span>
                    </div>
                )}
            </div>
        </div>
    )
}

export default MobileCardOrder
