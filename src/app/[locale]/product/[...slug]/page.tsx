import ProductPage from '@/components/product-page'
import ProductPageMobile from '@/components/product-page-mobile'

export default function Product({ params }) {
    return (
        <>
            <div className="hidden lg:block">
                <ProductPage id={params.slug[0]} slug={params.slug[1]} />
            </div>
            <div className="lg:hidden">
                <ProductPageMobile id={params.slug[0]} slug={params.slug[1]} />
            </div>
        </>
    )
}
