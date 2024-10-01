'use client'
import ProductPage from '@/components/product/pages/desktop'
import ProductPageMobile from '@/components/product/pages/mobile'
import React from 'react'

export default function Product() {
    return (
        <>
            <div className="hidden lg:block">
                <ProductPage />
            </div>
            <div className="lg:hidden">
                <ProductPageMobile />
            </div>
        </>
    )
}
