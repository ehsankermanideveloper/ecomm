import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { OrderItems } from '@/queries/order/type'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { More, MessageQuestion, ShoppingCart } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import { FC, ReactNode, useState } from 'react'
import FieldsAffectPrice from '../shared/FieldsAffectPrice'
import { Button } from '@/components/ui/button'
import ModalWriteReview from '@/components/modals/writeReview'
import ResponsiveModal from '@/components/modals/responsive-modal'
import useLargeScreen from '@/hooks/useLargeScreen'
import { ResponsiveMenu } from '@/components/ui/responsive-menu'
import {
    getProductImage,
    getTruncatedProductName,
} from '../../_utils/orderHelpers'

// DEV FLAG: Set to true to use mock data (6 items) for testing
// Set to false to use real data from props
const DEV_USE_MOCK_DATA = false

type Props = {
    header?: ReactNode
    isVertical?: boolean
    items?: OrderItems[]
    orderType?: string
    orderCode?: string
    showActions?: boolean
}

// Component for action buttons with review modal
const ItemActionButtons: FC<{ item: OrderItems; showActions: boolean }> = ({
    item,
    showActions,
}) => {
    const t = useTranslations()
    const isLargeScreen = useLargeScreen()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const productSlug = item.productInstance?.slug || ''

    if (!showActions) return null

    const menuItems = [
        {
            label: t('order-need-help'),
            icon: <MessageQuestion size={24} className="text-grayscale-950" />,
            onClick: () => {
                // TODO: Implement need help action
            },
        },
        // {
        //     label: t('order-reorder'),
        //     icon: <ShoppingCart size={24} className="text-grayscale-950" />,
        //     onClick: () => {
        //         // TODO: Implement reorder action
        //     },
        // },
    ]

    return (
        <>
            <div className="mt-2 flex items-center justify-end gap-2">
                <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setIsModalOpen(true)}
                >
                    {t('writeAReview')}
                </Button>
                <ResponsiveMenu
                    menuItems={menuItems}
                    trigger={
                        <More
                            size={18}
                            className="rotate-90 text-grayscale-900"
                        />
                    }
                    className="flex items-center gap-2 rounded-lg bg-grayscale-100 p-2 hover:bg-grayscale-50"
                />
            </div>

            {/* Write Review Modal */}
            <ResponsiveModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                modalName={isLargeScreen ? undefined : t('writeAReview')}
                desktopWidth="max-w-[640px]"
                desktopHeight="max-h-[90vh]"
                className="w-full"
                contentClassName="flex flex-col h-full"
            >
                {({ handleClose }) => (
                    <ModalWriteReview
                        slug={productSlug}
                        onClose={handleClose}
                    />
                )}
            </ResponsiveModal>
        </>
    )
}

const OrderItemsCard: FC<Props> = ({
    header,
    isVertical,
    items,
    orderType,
    orderCode,
    showActions = false,
}) => {
    const t = useTranslations()
    const [showAllItems, setShowAllItems] = useState(false)

    // Get product name from item (needs translation)
    const getProductName = (item: OrderItems) => {
        return (
            item.productInstance?.title ||
            item.product?.modelName ||
            t('order-product')
        )
    }

    // Get store name from item
    const getStoreName = (item: OrderItems) => {
        return item.store?.name || t('order-store')
    }

    // Get price from item
    const getPrice = (item: OrderItems) => {
        return item.productInstance?.formattedPrice
    }

    const fields = (index: number) =>
        items?.[index]?.productInstance?.fieldsValue?.filter(
            (f) => f.field.affectPrice === true
        )

    return (
        <div className="flex flex-col gap-5">
            {header}
            <div
                className={cn(
                    'flex items-center',
                    'max-h-[500px]',
                    'overflow-hidden',
                    isVertical ? 'flex-col items-start gap-3' : 'flex-row'
                )}
            >
                {items && items.length > 0 ? (
                    <div className="grid w-full grid-cols-1 gap-3">
                        {(showAllItems ? items : items.slice(0, 2)).map(
                            (item, index) =>
                                orderType && orderCode ? (
                                    <Link
                                        key={item.id || index}
                                        href={`/dashboard/order/${orderType}/details/${orderCode}`}
                                        className="flex w-full gap-3"
                                    >
                                        <div className="h-fit w-[50px] overflow-hidden rounded-md bg-grayscale-300 px-3 py-1">
                                            <Image
                                                className="text-xs"
                                                src={
                                                    getProductImage(item) ||
                                                    '/images/product/product-2.png'
                                                }
                                                width={50}
                                                height={70}
                                                alt={getTruncatedProductName(
                                                    item
                                                )}
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col gap-2">
                                            <span className="text-brand-600 w-full max-w-[330px] text-sm font-semibold">
                                                {getProductName(item)}
                                            </span>
                                            <div className="flex gap-2">
                                                <span className="text-xs text-grayscale-700">
                                                    {t('order-store-label')}
                                                </span>
                                                <span className="text-xs text-warning-500 underline">
                                                    {getStoreName(item)}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-5">
                                                <div className="flex items-center gap-1">
                                                    <span className="text-xs text-grayscale-700">
                                                        {t(
                                                            'order-quantity-label'
                                                        )}
                                                    </span>
                                                    <span className="text-xs text-grayscale-950">
                                                        {item.qty || 1}
                                                    </span>
                                                </div>
                                            </div>

                                            <FieldsAffectPrice
                                                fieldItems={fields(index)}
                                            />

                                            <ShowPrice
                                                price={getPrice(item)}
                                                className="text-base font-bold text-grayscale-950"
                                            />

                                            {/* Action Buttons for Item */}
                                            <ItemActionButtons
                                                item={item}
                                                showActions={showActions}
                                            />
                                        </div>
                                    </Link>
                                ) : (
                                    <div
                                        key={item.id || index}
                                        className="flex w-full items-start gap-3 border-b pb-2 last:border-none"
                                    >
                                        <div className="flex h-fit w-[60px] items-center justify-center overflow-hidden rounded-2xl bg-grayscale-300">
                                            <Image
                                                className="text-xs"
                                                src={
                                                    getProductImage(item) ||
                                                    '/images/product/product-2.png'
                                                }
                                                width={50}
                                                height={70}
                                                alt={getTruncatedProductName(
                                                    item
                                                )}
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col gap-2">
                                            <span className="w-full text-sm font-normal text-grayscale-900">
                                                {getProductName(item)}
                                            </span>
                                            <div className="flex gap-2">
                                                <span className="text-xs text-grayscale-700">
                                                    {t('order-store-label')}
                                                </span>
                                                <span className="text-xs text-warning-500 underline">
                                                    {getStoreName(item)}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-5">
                                                <div className="flex items-center gap-1">
                                                    <span className="text-xs text-grayscale-700">
                                                        {t(
                                                            'order-quantity-label'
                                                        )}
                                                    </span>
                                                    <span className="text-xs text-grayscale-950">
                                                        {item.qty || 1}
                                                    </span>
                                                </div>
                                            </div>

                                            <FieldsAffectPrice
                                                fieldItems={fields(index)}
                                            />

                                            <ShowPrice
                                                price={getPrice(item)}
                                                className="text-base font-bold text-grayscale-950"
                                            />

                                            {/* Action Buttons for Item */}
                                            <ItemActionButtons
                                                item={item}
                                                showActions={showActions}
                                            />
                                        </div>
                                    </div>
                                )
                        )}
                    </div>
                ) : (
                    <div className="flex w-full items-center justify-center py-4">
                        <span className="text-sm text-grayscale-700">
                            {t('order-no-items')}
                        </span>
                    </div>
                )}
            </div>

            {/* Show More / Show Less Button - Below items */}
            {items && items.length > 2 && (
                <div className="flex w-full justify-center">
                    <button
                        onClick={() => setShowAllItems(!showAllItems)}
                        className="flex items-center gap-2 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-500"
                    >
                        {showAllItems ? (
                            <>
                                <span className="text-xs">{t('showLess')}</span>
                                <ChevronUp className="h-4 w-4" />
                            </>
                        ) : (
                            <>
                                <span className="text-xs">{t('showMore')}</span>
                                <ChevronDown className="h-4 w-4" />
                            </>
                        )}
                    </button>
                </div>
            )}
        </div>
    )
}

export default OrderItemsCard
