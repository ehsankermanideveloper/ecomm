'use client'
import ProductPage from '@/components/product/pages/desktop'
import ProductPageMobile from '@/components/product/pages/mobile'
import ProductContext from '@/components/product/context'

export default function Product() {
    return (
        <ProductContext>
            <div className="hidden lg:block">
                <ProductPage />
            </div>
            <div className="lg:hidden">
                <ProductPageMobile />
            </div>
        </ProductContext>
    )
}
