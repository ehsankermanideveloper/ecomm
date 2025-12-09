'use client'
import React from 'react'
import ProductListTitle from '../productList/products/ProductListTitle'
import { useSearchParams } from 'next/navigation'

export default function ShowTitle() {
    const searchParams = useSearchParams()
    const q = searchParams.get('q') as string
    return (
        <ProductListTitle
            productModel={''}
            productName={''}
            description={''}
            title={q}
        />
    )
}
