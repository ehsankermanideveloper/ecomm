'use client'
import Image from 'next/image'

import { ResultOrder } from '@/queries/order/type'
import { ArrowDown2, ArrowUp2, InfoCircle, TickCircle } from 'iconsax-react'
import { useState, useMemo } from 'react'
import { OrderCardHeaderStatus } from '../desktop'
import { useTranslations } from 'next-intl'
import {
    getProductImage,
    getTruncatedProductName,
} from '../../_utils/orderHelpers'

export default function CardOrderReturned({ ...order }: ResultOrder) {
    const t = useTranslations()
    const [showProduct, setShowProduct] = useState<boolean>(true)

    // Memoize items to prevent unnecessary recalculations
    const displayedItems = useMemo(() => {
        return order.items || []
    }, [order.items])

    const itemCount = displayedItems.length

    // Local helper for product name (needs translation)
    const getProductName = (item: ResultOrder['items'][0]) => {
        return (
            item.productInstance?.title ||
            item.product?.modelName ||
            t('order-product')
        )
    }

    // Use imported helper for image and truncated name
    const getTruncatedProductNameForAlt = (item: ResultOrder['items'][0]) => {
        const name = getProductName(item)
        return name.length > 15 ? name.slice(0, 15) + '...' : name
    }

    return (
        <div className="cursor-pointer rounded-2xl border border-grayscale-100 bg-white px-6 py-4">
            {/* header */}
            <OrderCardHeaderStatus {...order} />

            {/* items */}
            <div className="pt-4">
                <div className="flex items-center justify-between text-[#252525]">
                    <span className="text-lg font-semibold">
                        {t('item')} ({itemCount})
                    </span>

                    <button
                        type="button"
                        aria-expanded={showProduct}
                        aria-controls="returned-items-container"
                        onClick={() => setShowProduct(!showProduct)}
                    >
                        {showProduct ? (
                            <ArrowUp2 variant="Outline" size="1.5rem" />
                        ) : (
                            <ArrowDown2 variant="Outline" size="1.5rem" />
                        )}
                    </button>
                </div>

                {/* list product */}
                <div
                    id="returned-items-container"
                    className={`relative grid w-full grid-cols-2 gap-6 overflow-hidden duration-200`}
                    style={{
                        maxHeight: showProduct
                            ? displayedItems.length * 146 + 24
                            : 0,
                        marginTop: showProduct ? 12 : 0,
                    }}
                    aria-hidden={!showProduct}
                >
                    {displayedItems.map((item) => (
                        <div
                            key={item.id || Math.random()}
                            className="rounded-2xl border border-grayscale-100 p-4"
                        >
                            <div className="flex items-center gap-2 text-lg font-semibold text-[#252525]">
                                <TickCircle
                                    color="#6DCB23"
                                    size="1.5rem"
                                    aria-hidden="true"
                                />
                                <span>
                                    {t('order-returned-goods-received')}
                                </span>
                            </div>

                            <div className="mt-3 flex items-center gap-3">
                                <div className="overflow-hidden rounded-md">
                                    <Image
                                        loading="lazy"
                                        src={
                                            getProductImage(item) ||
                                            '/images/product/product-2.png'
                                        }
                                        width={72}
                                        priority={false}
                                        height={72}
                                        alt={getTruncatedProductNameForAlt(
                                            item
                                        )}
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <p className="font-medium text-[#252525]">
                                        {getProductName(item)}
                                    </p>
                                    <div className="flex items-center gap-1 text-[#888888]">
                                        <InfoCircle
                                            size="1.5rem"
                                            variant="Outline"
                                            aria-hidden="true"
                                        />
                                        {t('order-returned-technical-defects')}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
