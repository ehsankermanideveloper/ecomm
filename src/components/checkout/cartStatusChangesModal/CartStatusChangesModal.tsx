'use client'

import { Refresh } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'

import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import { useCartActions } from '@/queries/cart/useCart'
import { CartItem } from '@/redux/cart/cartSlice'
import { useCallback, useEffect } from 'react'
import ShowItemProperties from '../cart/components/ShowItemProperties'
import CartStatusBanner from './CartStatusBanner'

type Props = {
    items: CartItem[]
    onDismiss: () => void
}

export default function CartStatusChangesModal({ items, onDismiss }: Props) {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const { acknowledgeChanges, cart } = useCartActions()

    const handleDismiss = useCallback(() => {
        if (cart?.id) acknowledgeChanges.mutate(cart?.id)
    }, [acknowledgeChanges, cart])

    useEffect(() => {
        if (acknowledgeChanges.isSuccess) {
            onDismiss()
        }
    }, [acknowledgeChanges.isSuccess, onDismiss])

    return (
        <div className="flex h-full flex-col lg:max-h-[min(90vh,40rem)]">
            <div className="flex flex-col gap-4 border-b border-grayscale-200 p-6 pb-4">
                {isDesktop && (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100 text-primary-600">
                        <Refresh size={20} variant="Bold" />
                    </div>
                )}
                <div className="space-y-2">
                    <h2 className="text-xl font-semibold text-grayscale-950">
                        {t('cart-status-changes-title')}
                    </h2>
                    {isDesktop && (
                        <p className="text-sm leading-relaxed text-grayscale-700">
                            {t('cart-status-changes-subtitle')}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
                <div className="flex flex-col gap-6">
                    {items.map((product) => (
                        <div
                            key={product.id}
                            className="flex flex-col gap-3 border-b border-grayscale-200 pb-6 last:border-b-0 last:pb-0"
                        >
                            <div className="flex gap-3">
                                <Image
                                    loading="lazy"
                                    className="h-24 w-24 shrink-0 rounded-lg bg-grayscale-100 object-cover"
                                    src={
                                        product.productInstance?.gallery?.[0]
                                            ?.file?.link ?? ''
                                    }
                                    alt=""
                                    width={96}
                                    height={96}
                                />
                                <div className="flex min-w-0 flex-1 flex-col gap-2">
                                    <p className="line-clamp-2 font-yakanEnNum text-sm font-semibold text-grayscale-950">
                                        {`${product.productInstance?.product?.name} ${t('code')} ${product.productInstance?.product?.code}`}
                                    </p>
                                    <ShowItemProperties
                                        fieldsValue={
                                            product.productInstance?.fieldsValue
                                        }
                                    />
                                    <p className="text-sm text-grayscale-700">
                                        {t('quantity')}: {product.qty}
                                    </p>
                                    <ShowPrice
                                        className="text-sm font-bold"
                                        price={
                                            product.productInstance
                                                ?.formattedPrice
                                        }
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                {product.statusBanners?.map((banner, index) => (
                                    <CartStatusBanner
                                        key={`${product.id}-${banner.value}-${index}`}
                                        banner={banner}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="border-t border-grayscale-200 p-6 pt-4">
                <Button
                    className="w-full lg:w-auto"
                    onClick={handleDismiss}
                    loading={acknowledgeChanges.isPending}
                    disabled={acknowledgeChanges.isPending}
                >
                    {t('cart-status-changes-understood')}
                </Button>
            </div>
        </div>
    )
}
