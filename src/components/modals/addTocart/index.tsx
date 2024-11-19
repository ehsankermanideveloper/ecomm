'use client'
import { Link } from '@/navigation'
import { CartData } from '@/redux/cart/cartSlice'
import { TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import React from 'react'

export default function ModalAddToCart({ summary, cartItems }: CartData) {
    const t = useTranslations()
    return (
        <div className="mt-auto">
            <div className="border-b border-[#ddd] px-4 py-2">
                <p className="flex items-center gap-1.5 text-lg font-medium text-[#3AAD00]">
                    <TickCircle size="1.5rem" variant="Bold" />{' '}
                    {t('addedToCart')}
                </p>
            </div>

            <div className="border-b border-[#DDDDDD] px-4 py-2">
                <div className="flex items-center justify-between text-lg">
                    <span className="text-[#808080]">{t('subtotal')}</span>
                    <span>${summary?.subTotal?.fixed?.value}</span>
                </div>

                <div className="flex items-center justify-between text-lg">
                    <span className="text-[#808080]">{t('taxes')}</span>
                    <span>{t('checkout-calculated')}</span>
                </div>
            </div>

            <div className="flex items-center justify-between px-4 py-2">
                <span className="text-[#808080]">{t('total-estimated')}</span>
                <span>${summary.total?.fixed?.value}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 px-4 py-4">
                <Link className="flex w-full" href={'/cart'}>
                    <button className="flex w-full items-center justify-center rounded-xl border border-[#DDDDDD] py-2 text-base font-semibold">
                        {t('cart-view')}
                    </button>
                </Link>
                <Link href={'/cart'} className="flex w-full">
                    <button className="flex w-full items-center justify-center rounded-xl border border-primary-600 bg-primary-600 py-2 text-base font-semibold text-white">
                        {t('checkout')} ({cartItems?.length})
                    </button>
                </Link>
            </div>
        </div>
    )
}
