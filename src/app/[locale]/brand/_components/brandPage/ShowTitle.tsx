'use client'

import React from 'react'

import { useSearchParams } from 'next/navigation'
import ProductListTitle from '@/components/productList/products/ProductListTitle'

interface ShowTitleProps {
    /** When on brands-only page, title from API (filters.brands[0].title) */
    brandTitle?: string | null
}

export default function ShowTitle({ brandTitle }: ShowTitleProps) {
    const searchParams = useSearchParams()
    const q = searchParams.get('q') ?? ''
    const title = brandTitle != null && brandTitle !== '' ? brandTitle : q
    return (
        <ProductListTitle
            productModel=""
            productName=""
            description=""
            title={title}
        />
    )
}
