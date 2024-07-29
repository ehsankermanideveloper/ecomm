'use client'
import ProductPage from '@/components/product-page'
import ProductPageMobile from '@/components/product-page-mobile'
import useLargeScreen from '@/hooks/useLargeScreen'

export default function Product({ params }) {
    const largeScreen = useLargeScreen()

    return (
        <>
            {largeScreen ? (
                <ProductPage id={params.slug[0]} slug={params.slug[1]} />
            ) : (
                <ProductPageMobile id={params.slug[0]} slug={params.slug[1]} />
            )}
        </>
    )
}
