import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { OrderItems } from '@/queries/order/type'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { More, MessageQuestion, Messages2 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import { FC, Fragment, ReactNode, useState } from 'react'
import Divider from '@/components/divider'
import FieldsAffectPrice from '../shared/FieldsAffectPrice'
import { Button } from '@/components/ui/button'
import ModalWriteReview, {
    type ModalWriteReviewInitialProduct,
} from '@/components/modals/writeReview'
import ResponsiveModal from '@/components/modals/responsive-modal'
import useLargeScreen from '@/hooks/useLargeScreen'
import { ResponsiveMenu } from '@/components/ui/responsive-menu'
import {
    getProductImage,
    getTruncatedProductName,
} from '../../_utils/orderHelpers'
import type { SuggestedInstanceProps } from '@/components/product/type'

// DEV FLAG: Set to true to use mock data (6 items) for testing
// Set to false to use real data from props
const DEV_USE_MOCK_DATA = false

// تابع کمکی برای تبدیل OrderItems به داده‌های اولیه ModalWriteReview
function itemToInitialProductData(
    item: OrderItems
): ModalWriteReviewInitialProduct {
    const pi = item.productInstance
    const product = item.product
    const store = item.store

    const preview: Partial<SuggestedInstanceProps> = {
        id: pi?.id,
        title: pi?.title,
        name: `${product?.name}  کد${product?.code}`,
        gallery: product?.galleries?.map((g) => ({
            id: g?.id,
            file: { link: g?.file?.link },
        })) as SuggestedInstanceProps['gallery'],
        store:
            store?.name != null
                ? ({ name: store.name } as SuggestedInstanceProps['store'])
                : undefined,
        formattedPrice: pi?.formattedPrice as SuggestedInstanceProps['formattedPrice'],
        fieldsValue: pi?.fieldsValue?.map((fv, i) => ({
            id: String(i),
            fieldId: '',
            field: {
                name: fv?.field?.name ?? '',
                fieldName: '',
                affectPrice: false,
            },
            type: 'select' as const,
            options: [
                {
                    name: fv?.option?.name ?? fv?.option?.value ?? '',
                    value: fv?.option?.value ?? fv?.option?.name ?? '',
                },
            ],
            option: {
                name: fv?.option?.name ?? '',
                value: fv?.option?.value ?? '',
            },
        })) as SuggestedInstanceProps['fieldsValue'],
    }

    return {
        productInstanceId: pi?.id ?? '',
        productId: product?.id ?? '',
        preview,
    }
}

type Props = {
    header?: ReactNode
    isVertical?: boolean
    items?: OrderItems[]
    orderType?: string
    orderCode?: string
    showActions?: boolean
    onRefresh?: () => void // اختیاری: جهت به‌روزرسانی داده‌ها پس از ثبت نظر
}

// کامپوننت دکمه‌های عملیاتی با مدال نظردهی
const ItemActionButtons: FC<{
    item: OrderItems
    showActions: boolean
    onRefresh?: () => void
}> = ({ item, showActions, onRefresh }) => {
    const t = useTranslations()
    const isLargeScreen = useLargeScreen()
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
                {/* استفاده از ResponsiveModal به صورت uncontrolled با trigger (مشابه فایل اول) */}
                <ResponsiveModal
                    modalName={isLargeScreen ? undefined : t('writeAReview')}
                    trigger={
                        <Button variant="secondary" size="sm">
                            {t('writeAReview')}
                        </Button>
                    }
                    desktopWidth="max-w-[640px]"
                    desktopHeight="max-h-[90vh]"
                    className="w-full"
                    contentClassName="flex flex-col h-full"
                >
                    {({ handleClose }) => (
                        <ModalWriteReview
                            slug={productSlug}
                            reviewTarget="orderItem"
                            orderItemId={item.id}
                            isDesktop={isLargeScreen}
                            initialProductData={itemToInitialProductData(item)}
                            onClose={() => {
                                handleClose()
                                onRefresh?.()
                            }}
                        />
                    )}
                </ResponsiveModal>

                {/* <ResponsiveMenu
                    menuItems={menuItems}
                    trigger={
                        <More
                            size={18}
                            className="rotate-90 text-grayscale-900"
                        />
                    }
                    className="flex items-center gap-2 rounded-lg bg-grayscale-100 p-2 hover:bg-grayscale-50"
                /> */}
            </div>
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
    onRefresh,
}) => {
    const t = useTranslations()
    const [showAllItems, setShowAllItems] = useState(false)

    // دریافت نام محصول
    const getProductName = (item: OrderItems) => {
        return `${item?.product?.name} کد${item?.product?.code}`
            // item.productInstance?.title ||
            // item.product?.modelName ||
            // t('order-product')
    
    }

    // دریافت نام فروشگاه
    const getStoreName = (item: OrderItems) => {
        return item.store?.name || t('order-store')
    }

    // دریافت قیمت
    const getPrice = (item: OrderItems) => {
        return item.productInstance?.formattedPrice
    }

    const fields = (index: number) =>
        items?.[index]?.productInstance?.fieldsValue?.filter(
            (f) => f.field.affectPrice === true
        )

    const imageWrapperClass =
        'flex h-[120px] w-[120px] flex-shrink-0 items-center justify-center overflow-hidden rounded-lg bg-grayscale-100 p-2'

    return (
        <div className="flex flex-col gap-5">
            {header}
            <div
                className={cn(
                    'flex overflow-visible',
                    isVertical
                        ? 'flex-col items-start gap-3'
                        : 'flex-row items-center'
                )}
            >
                {items && items.length > 0 ? (
                    <div className="flex w-full flex-col gap-4">
                        {(showAllItems ? items : items.slice(0, 2)).map(
                            (item, index) => {
                                const displayedItems = showAllItems
                                    ? items!
                                    : items!.slice(0, 2)
                                const isLast =
                                    index === displayedItems.length - 1
                                return (
                                    <Fragment key={item.id ?? index}>
                                        {orderType && orderCode ? (
                                            <Link
                                                href={`/dashboard/order/${orderType}/details/${orderCode}`}
                                                className="flex w-full gap-3"
                                            >
                                                <div
                                                    className={imageWrapperClass}
                                                >
                                                     <Image
                   loading="lazy"
                                                        className="object-contain"
                                                        src={
                                                            getProductImage(
                                                                item
                                                            ) ||
                                                            '/images/product/product-2.png'
                                                        }
                                                        width={120}
                                                        height={120}
                                                        alt={getTruncatedProductName(
                                                            item
                                                        )}
                                                    />
                                                </div>
                                                <div className="flex min-w-0 flex-1 flex-col gap-2">
                                                    <span className="text-brand-600 line-clamp-2 max-w-[330px] text-sm font-semibold">
                                                        {getProductName(item)}
                                                    </span>
                                                    <div className="flex gap-2">
                                                        <span className="text-xs text-grayscale-700">
                                                            {t(
                                                                'order-store-label'
                                                            )}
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
                                                        fieldItems={fields(
                                                            index
                                                        )}
                                                    />

                                                    <ShowPrice
                                                        price={getPrice(item)}
                                                        className="text-base font-bold text-grayscale-950"
                                                    />

                                                    {/* دکمه‌های عملیاتی */}
                                                    <ItemActionButtons
                                                        item={item}
                                                        showActions={
                                                            showActions
                                                        }
                                                        onRefresh={onRefresh}
                                                    />
                                                </div>
                                            </Link>
                                        ) : (
                                            <div className="flex w-full items-start gap-3">
                                                <div
                                                    className={imageWrapperClass}
                                                >
                                                     <Image
                   loading="lazy"
                                                        className="object-contain"
                                                        src={
                                                            getProductImage(
                                                                item
                                                            ) ||
                                                            '/images/product/product-2.png'
                                                        }
                                                        width={120}
                                                        height={120}
                                                        alt={getTruncatedProductName(
                                                            item
                                                        )}
                                                    />
                                                </div>
                                                <div className="flex min-w-0 flex-1 flex-col gap-2">
                                                    <span className="line-clamp-2 text-sm font-normal text-grayscale-900">
                                                        {getProductName(item)}
                                                    </span>
                                                    <div className="flex gap-2">
                                                        <span className="text-xs text-grayscale-700">
                                                            {t(
                                                                'order-store-label'
                                                            )}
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
                                                        fieldItems={fields(
                                                            index
                                                        )}
                                                    />

                                                    <ShowPrice
                                                        price={getPrice(item)}
                                                        className="text-base font-bold text-grayscale-950"
                                                    />

                                                    {/* دکمه‌های عملیاتی */}
                                                    <ItemActionButtons
                                                        item={item}
                                                        showActions={
                                                            showActions
                                                        }
                                                        onRefresh={onRefresh}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                        {displayedItems.length > 1 &&
                                            !isLast && (
                                                <Divider className="my-1" />
                                            )}
                                    </Fragment>
                                )
                            }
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

            {/* دکمه نمایش بیشتر/کمتر */}
            {items && items.length > 2 && (
                <div className="flex w-full justify-center">
                    <button
                        onClick={() => setShowAllItems(!showAllItems)}
                        className="flex items-center gap-2 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-500"
                    >
                        {showAllItems ? (
                            <>
                                <span className="text-xs">
                                    {t('showLess')}
                                </span>
                                <ChevronUp className="h-4 w-4" />
                            </>
                        ) : (
                            <>
                                <span className="text-xs">
                                    {t('showMore')}
                                </span>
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