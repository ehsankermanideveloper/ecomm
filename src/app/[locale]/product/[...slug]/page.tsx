'use client'
import ProductPage from '@/components/product-page'
import ProductPageMobile from '@/components/product-page-mobile'
import useLargeScreen from '@/hooks/useLargeScreen'

export default function Product() {
    const largeScreen = useLargeScreen()

    return largeScreen ? <ProductPage /> : <ProductPageMobile />
}
