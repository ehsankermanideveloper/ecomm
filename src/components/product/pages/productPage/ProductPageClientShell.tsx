'use client'

import { useEffect, useState } from 'react'
import ProductPage from './index'
import type { GetProductBySlugResult } from '@/queries/product/useProductData'

type Props = {
    productSSR: GetProductBySlugResult
}

export default function ProductPageClientShell({ productSSR }: Props) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        // به محض فعال شدن کلاینت، نسخه SSR را مخفی کن تا دو تا محصول دیده نشود
        const el = document.getElementById('ssr-product-fallback')
        if (el) {
            el.style.display = 'none'
        }
    }, [])

    if (!mounted) {
        return null // در سرور و قبل از هیدریشن هیچ چیز برنمی‌گرداند
    }

    return <ProductPage productSSR={productSSR} />
}
