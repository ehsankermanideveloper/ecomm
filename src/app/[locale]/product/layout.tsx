import { Children } from '@/_types'
import ProductContext from '@/components/product/context'
import React from 'react'

export default function ProductLayout({ children }: Children) {
    return <ProductContext>{children}</ProductContext>
}
