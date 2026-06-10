'use client'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import React from 'react'

export default function NoCart() {
    const t = useTranslations()
    return (
        <div className="mx-auto flex flex-col items-center gap-4 py-20">
             <Image
                   loading="lazy"
                src="/images/cart-empty.png"
                alt="Empty cart"
                width={248}
                height={200}
            />
            <p className="text-center text-2xl font-semibold text-grayscale-950">
                {t('cart-empty')}
            </p>
            <p className="max-w-sm text-center text-sm font-medium text-grayscale-700">
                {t('cart-empty-description')}
            </p>
        </div>
    )
}
